const crypto = require("node:crypto");
const nodemailer = require("nodemailer");
const { get, put } = require("@vercel/blob");

const state = global.__WEDDING_ZONE_STATE__ || {
  otp: new Map(),
  accounts: [],
  orders: [],
  customOrders: [],
  pendingPayments: new Map()
};
global.__WEDDING_ZONE_STATE__ = state;
if (!state.pendingPayments) state.pendingPayments = new Map();
const DATA_PATH = "wedding-zone/data.json";

const smtpUser = process.env.WEDDING_SMTP_USER;
const smtpPass = (process.env.WEDDING_SMTP_PASS || "").replace(/\s+/g, "");
const fromEmail = process.env.WEDDING_FROM_EMAIL || smtpUser;
const adminEmail = (process.env.WEDDING_ADMIN_EMAIL || "admin6@gmail.com").toLowerCase();
const adminPassword = process.env.WEDDING_ADMIN_PASSWORD || "9748928007";
const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
const razorpayWebhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
const PASSWORD_RULE_MESSAGE = "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";

module.exports = async function handler(request, response) {
  setCors(response);

  if (request.method === "OPTIONS") {
    response.statusCode = 204;
    response.end();
    return;
  }

  const url = new URL(request.url, "https://wedding-zone.local");
  const route = url.pathname.replace(/^\/api\/?/, "/");

  try {
    if (route === "/send-otp" && request.method === "POST") return sendOtp(request, response);
    if (route === "/verify-otp" && request.method === "POST") return verifyOtp(request, response);
    if (route === "/accounts" && request.method === "POST") return accounts(request, response);
    if (route === "/payments/create-order" && request.method === "POST") return createPaymentOrder(request, response);
    if (route === "/payments/verify" && request.method === "POST") return verifyPayment(request, response);
    if (route === "/payments/webhook" && request.method === "POST") return razorpayWebhook(request, response);
    if (route === "/orders") return collection(request, response, "orders");
    if (route.startsWith("/orders/")) return deleteRecord(request, response, "orders", route.replace("/orders/", ""));
    if (route === "/custom-orders") return collection(request, response, "customOrders");
    if (route.startsWith("/custom-orders/")) return deleteRecord(request, response, "customOrders", route.replace("/custom-orders/", ""));

    json(response, 404, { error: "Route not found" });
  } catch (error) {
    json(response, 500, { error: error.message || "Server error" });
  }
};

function setCors(response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

async function body(request) {
  if (request.body && typeof request.body === "object") return request.body;

  return new Promise((resolve, reject) => {
    let data = "";
    request.on("data", chunk => {
      data += chunk;
      if (data.length > 1_000_000) request.destroy();
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(data || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    request.on("error", reject);
  });
}

async function rawBody(request) {
  return new Promise((resolve, reject) => {
    let data = "";
    request.setEncoding("utf8");
    request.on("data", chunk => {
      data += chunk;
      if (data.length > 1_000_000) request.destroy();
    });
    request.on("end", () => resolve(data));
    request.on("error", reject);
  });
}

async function sendOtp(request, response) {
  const { email } = await body(request);
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!validEmail(normalizedEmail)) {
    return json(response, 400, { error: "Please enter a valid email address" });
  }

  if (!smtpUser || !smtpPass) {
    return json(response, 500, { error: "Wedding Zone email service is not configured" });
  }

  const otp = String(crypto.randomInt(1000, 10000));
  const token = crypto.randomUUID();

  state.otp.set(token, {
    email: normalizedEmail,
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000
  });

  try {
    await sendMail(normalizedEmail, otp);
  } catch (error) {
    state.otp.delete(token);
    return json(response, 500, { error: formatMailError(error) });
  }

  json(response, 200, { token });
}

async function verifyOtp(request, response) {
  const { email, token, otp } = await body(request);
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const record = state.otp.get(token);

  if (!record || record.email !== normalizedEmail) {
    return json(response, 400, { error: "Verification request not found" });
  }

  if (record.expiresAt < Date.now()) {
    state.otp.delete(token);
    return json(response, 400, { error: "Verification code expired" });
  }

  if (record.otp !== String(otp || "").trim()) {
    return json(response, 400, { error: "Incorrect verification code" });
  }

  state.otp.delete(token);
  json(response, 200, { ok: true });
}

async function accounts(request, response) {
  const { action, email, password } = await body(request);
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const accountPassword = String(password || "");
  const data = await loadData();

  if (!validEmail(normalizedEmail)) {
    return json(response, 400, { error: "Please enter a valid email address" });
  }

  if (action === "signin" && normalizedEmail === adminEmail && accountPassword === adminPassword) {
    return json(response, 200, { ok: true, account: { email: normalizedEmail, role: "admin" } });
  }

  const account = data.accounts.find(entry => entry.email === normalizedEmail);

  if (action === "exists") return json(response, 200, { exists: Boolean(account) });

  if (action === "create") {
    if (account) {
      return json(response, 409, { error: "Account already exists. Please sign in.", code: "account_exists" });
    }
    if (!validPassword(accountPassword)) {
      return json(response, 400, { error: PASSWORD_RULE_MESSAGE });
    }

    const record = {
      email: normalizedEmail,
      salt: crypto.randomBytes(16).toString("hex"),
      createdAt: new Date().toISOString()
    };
    record.passwordHash = hash(accountPassword, record.salt);
    data.accounts.push(record);
    await saveData(data);
    return json(response, 200, { ok: true, account: publicAccount(record) });
  }

  if (action === "signin") {
    if (!account) {
      return json(response, 404, { error: "No account found. Create one first.", code: "account_not_found" });
    }

    if (account.passwordHash !== hash(accountPassword, account.salt)) {
      return json(response, 401, { error: "Wrong password. Please try again.", code: "wrong_password" });
    }

    return json(response, 200, { ok: true, account: publicAccount(account) });
  }

  json(response, 400, { error: "Unknown account action" });
}

async function createPaymentOrder(request, response) {
  ensureRazorpay();
  const draft = normalizeOrderDraft(await body(request));
  const receipt = draft.id.slice(0, 40);
  const razorpayOrder = await razorpayRequest("/orders", {
    amount: Math.round(draft.total * 100),
    currency: "INR",
    receipt,
    notes: {
      wedding_zone_order_id: draft.id,
      user_email: draft.userEmail
    }
  });

  state.pendingPayments.set(razorpayOrder.id, draft);
  json(response, 200, {
    key: razorpayKeyId,
    orderId: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    name: "Wedding Zone",
    description: draft.items.map(item => `${item.name} x ${item.qty}`).join(", ").slice(0, 255),
    customer: {
      name: draft.customer.name,
      email: draft.userEmail,
      contact: draft.customer.phone
    }
  });
}

async function verifyPayment(request, response) {
  ensureRazorpay();
  const payload = await body(request);
  const razorpayOrderId = String(payload.razorpay_order_id || "");
  const razorpayPaymentId = String(payload.razorpay_payment_id || "");
  const razorpaySignature = String(payload.razorpay_signature || "");

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return json(response, 400, { error: "Payment verification details are missing" });
  }

  const expected = crypto
    .createHmac("sha256", razorpayKeySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  if (!timingSafeEqual(expected, razorpaySignature)) {
    return json(response, 400, { error: "Payment verification failed" });
  }

  const draft = state.pendingPayments.get(razorpayOrderId) || normalizeOrderDraft(payload.order || {});
  const order = await savePaidOrder(draft, {
    provider: "razorpay",
    status: "paid",
    razorpayOrderId,
    razorpayPaymentId
  });
  state.pendingPayments.delete(razorpayOrderId);
  json(response, 200, { ok: true, order });
}

async function razorpayWebhook(request, response) {
  const raw = await rawBody(request);
  if (razorpayWebhookSecret) {
    const signature = String(request.headers["x-razorpay-signature"] || "");
    const expected = crypto.createHmac("sha256", razorpayWebhookSecret).update(raw).digest("hex");
    if (!signature || !timingSafeEqual(expected, signature)) {
      return json(response, 400, { error: "Invalid webhook signature" });
    }
  }

  const event = JSON.parse(raw || "{}");
  const payment = event.payload?.payment?.entity;
  const razorpayOrderId = payment?.order_id;
  if ((event.event === "payment.captured" || event.event === "order.paid") && razorpayOrderId) {
    const draft = state.pendingPayments.get(razorpayOrderId);
    if (draft) {
      await savePaidOrder(draft, {
        provider: "razorpay",
        status: "paid",
        razorpayOrderId,
        razorpayPaymentId: payment?.id || ""
      });
      state.pendingPayments.delete(razorpayOrderId);
    }
  }

  json(response, 200, { ok: true });
}

async function collection(request, response, collectionName) {
  const data = await loadData();
  const records = data[collectionName];
  if (request.method === "GET") return json(response, 200, { records });

  if (request.method === "POST") {
    const record = await body(request);
    records.push(record);
    await saveData(data);
    return json(response, 200, { ok: true, record });
  }

  if (request.method === "DELETE") {
    return json(response, 405, { error: "Bulk delete is disabled. Delete individual records from the admin page." });
  }

  json(response, 405, { error: "Method not allowed" });
}

async function deleteRecord(request, response, collectionName, id) {
  if (request.method !== "DELETE") return json(response, 405, { error: "Method not allowed" });

  const data = await loadData();
  const records = data[collectionName];
  const index = records.findIndex(record => String(record.id) === decodeURIComponent(id));
  if (index === -1) return json(response, 404, { error: "Record not found" });

  records.splice(index, 1);
  await saveData(data);
  json(response, 200, { ok: true });
}

function normalizeOrderDraft(input) {
  const draft = input.order && input.customer ? input : (input.order || input);
  const items = Array.isArray(draft.items) ? draft.items.map(item => ({
    id: String(item.id || ""),
    category: String(item.category || ""),
    name: String(item.name || "").slice(0, 120),
    price: Number(item.price || 0),
    qty: Math.max(1, Number(item.qty || 1)),
    image: String(item.image || "")
  })).filter(item => item.id && item.name && item.price > 0) : [];
  const delivery = Number(draft.delivery || 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + delivery;
  const customer = draft.customer || {};
  const normalized = {
    id: String(draft.id || `WZ-${Date.now().toString(36).toUpperCase()}`),
    date: String(draft.date || new Date().toLocaleString()),
    userEmail: String(draft.userEmail || "").trim().toLowerCase(),
    customer: {
      name: String(customer.name || "").trim(),
      phone: String(customer.phone || "").trim(),
      address: String(customer.address || "").trim(),
      paymentMethod: "Razorpay"
    },
    deliveryArea: String(draft.deliveryArea || ""),
    delivery,
    items,
    subtotal,
    total
  };

  if (!items.length) throw new Error("Order has no items");
  if (!validEmail(normalized.userEmail)) throw new Error("Customer email is required");
  if (!normalized.customer.name || !normalized.customer.phone || !normalized.customer.address) {
    throw new Error("Customer delivery details are required");
  }
  if (total < 1) throw new Error("Invalid order amount");
  return normalized;
}

async function savePaidOrder(draft, payment) {
  const data = await loadData();
  const existing = data.orders.find(order => order.payment?.razorpayOrderId === payment.razorpayOrderId || order.id === draft.id);
  if (existing) return existing;
  const order = {
    ...draft,
    payment,
    paidAt: new Date().toISOString()
  };
  data.orders.push(order);
  await saveData(data);
  return order;
}

async function loadData() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return {
      accounts: state.accounts,
      orders: state.orders,
      customOrders: state.customOrders
    };
  }

  try {
    const file = await get(DATA_PATH, { access: "private", useCache: false });
    if (!file?.stream) return emptyData();
    const text = await new Response(file.stream).text();
    return normalizeData(JSON.parse(text || "{}"));
  } catch (error) {
    if (/not found|404/i.test(String(error?.message || ""))) return emptyData();
    throw error;
  }
}

async function saveData(data) {
  const normalized = normalizeData(data);
  state.accounts = normalized.accounts;
  state.orders = normalized.orders;
  state.customOrders = normalized.customOrders;

  if (!process.env.BLOB_READ_WRITE_TOKEN) return normalized;

  await put(DATA_PATH, JSON.stringify(normalized, null, 2), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60
  });
  return normalized;
}

function emptyData() {
  return { accounts: [], orders: [], customOrders: [] };
}

function normalizeData(data) {
  return {
    accounts: Array.isArray(data.accounts) ? data.accounts : [],
    orders: Array.isArray(data.orders) ? data.orders : [],
    customOrders: Array.isArray(data.customOrders) ? data.customOrders : []
  };
}

function ensureRazorpay() {
  if (!razorpayKeyId || !razorpayKeySecret) {
    throw new Error("Razorpay payment gateway is not configured");
  }
}

async function razorpayRequest(path, payload) {
  const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64");
  const result = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const data = await result.json().catch(() => ({}));
  if (!result.ok) {
    throw new Error(data.error?.description || "Razorpay request failed");
  }
  return data;
}

function timingSafeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

async function sendMail(email, otp) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  await transporter.sendMail({
    from: `"Wedding Zone" <${fromEmail}>`,
    to: email,
    subject: "Wedding Zone account verification code",
    text: `Your Wedding Zone verification code is ${otp}. It expires in 10 minutes.`
  });
}

function publicAccount(account) {
  return {
    email: account.email,
    role: "customer",
    createdAt: account.createdAt
  };
}

function hash(value, salt) {
  return crypto.pbkdf2Sync(String(value), salt, 120000, 32, "sha256").toString("hex");
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
}

function formatMailError(error) {
  const message = String(error?.message || "Gmail could not send the code");
  if (/application-specific password|app password|invalid login|535|534/i.test(message)) {
    return "Gmail rejected the sender login. Check WEDDING_SMTP_USER and WEDDING_SMTP_PASS.";
  }
  if (/timed out|network|connection|econn/i.test(message)) {
    return "The email server could not reach Gmail SMTP right now.";
  }
  return message;
}

function json(response, statusCode, payload) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(payload));
}
