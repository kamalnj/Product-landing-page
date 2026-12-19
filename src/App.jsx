import { useRef, useState } from "react";
import { SCRIPT_URL, PRODUCTS, BOX_CONTENT } from "./config.js";

const PHONE_RE = /^(0|\+212|00212)[5-7]\d{8}$/;

function ProductBand({ p, onOrder }) {
  return (
    <section className={`band theme-${p.theme}`} id={p.id}>
      <div className="band-inner">
        <div className="band-photos">
          <img src={p.open} alt={`صندوق ${p.name} مفتوح`} loading="lazy" className="photo-main" />
          {p.cover && <img src={p.cover} alt={`غلاف صندوق ${p.name}`} loading="lazy" className="photo-cover" />}
        </div>
        <div className="band-text">
          <p className="band-brand">{p.brand}</p>
          <h2>{p.name}</h2>
          <p className="band-tag">{p.tagline}</p>
          <p className="band-price">
            <strong>{p.price} درهم</strong>
            <span>التوصيل مجاني</span>
          </p>
          <button className="btn" onClick={() => onOrder(p.id)}>اطلب {p.name} الآن</button>
        </div>
      </div>
    </section>
  );
}

function OrderForm({ productId, setProductId, formRef }) {
  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const product = PRODUCTS.find((p) => p.id === productId);
  const total = product.price * qty;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = "اكتب اسمك الكامل";
    if (!PHONE_RE.test(form.phone.replace(/[\s.-]/g, ""))) e.phone = "رقم الهاتف غير صحيح، مثال: 0612345678";
    if (form.city.trim().length < 2) e.city = "اكتب اسم المدينة";
    if (form.address.trim().length < 6) e.address = "اكتب عنوانك بالتفصيل";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === "sending" || !validate()) return;
    if (form.website) return; // honeypot: bots only
    setStatus("sending");
    const body = new URLSearchParams({
      product: `${product.brand} - ${product.name}`,
      quantity: String(qty),
      total: `${total} DH`,
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      website: form.website,
    });
    try {
      // no-cors : la réponse est opaque, mais la commande est bien reçue par Google
      await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="success" role="status" ref={formRef}>
        <h3>تم استلام طلبك ✓</h3>
        <p>شكراً {form.name}. سنتصل بك على الرقم {form.phone} لتأكيد الطلب، ثم يصلك الصندوق مجاناً وتدفع عند الاستلام.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate ref={formRef}>
      <fieldset className="choices">
        <legend>اختر الصندوق</legend>
        {PRODUCTS.map((p) => (
          <label key={p.id} className={`choice theme-${p.theme} ${p.id === productId ? "on" : ""}`}>
            <input type="radio" name="product" checked={p.id === productId} onChange={() => setProductId(p.id)} />
            <img src={p.open} alt="" />
            <span>{p.name}</span>
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="qty">الكمية</label>
        <div className="qty">
          <button type="button" aria-label="أنقص" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <output id="qty">{qty}</output>
          <button type="button" aria-label="زد" onClick={() => setQty((q) => Math.min(10, q + 1))}>+</button>
        </div>
      </div>

      {[
        ["name", "الاسم الكامل", "text", "name"],
        ["phone", "رقم الهاتف", "tel", "tel"],
        ["city", "المدينة", "text", "address-level2"],
      ].map(([k, label, type, ac]) => (
        <div className="field" key={k}>
          <label htmlFor={k}>{label}</label>
          <input id={k} type={type} autoComplete={ac} value={form[k]} onChange={set(k)} dir={k === "phone" ? "ltr" : "rtl"} inputMode={k === "phone" ? "tel" : undefined} aria-invalid={!!errors[k]} />
          {errors[k] && <p className="err">{errors[k]}</p>}
        </div>
      ))}
      <div className="field">
        <label htmlFor="address">العنوان الكامل</label>
        <textarea id="address" rows="3" autoComplete="street-address" value={form.address} onChange={set("address")} aria-invalid={!!errors.address} />
        {errors.address && <p className="err">{errors.address}</p>}
      </div>

      {/* piège anti-spam : invisible pour les humains */}
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} name="website" />

      <div className="summary">
        <span>{product.name} × {qty}</span>
        <span>التوصيل: مجاني</span>
        <strong>المجموع: {total} درهم</strong>
      </div>

      <button className="btn btn-block" disabled={status === "sending"}>
        {status === "sending" ? "جاري إرسال الطلب..." : "تأكيد الطلب والدفع عند الاستلام"}
      </button>
      {status === "error" && <p className="err">تعذر إرسال الطلب. تحقق من الاتصال وحاول مرة أخرى.</p>}
    </form>
  );
}

export default function App() {
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const formRef = useRef(null);
  const goOrder = (id) => {
    if (id) setProductId(id);
    setTimeout(() => document.getElementById("order").scrollIntoView({ behavior: "smooth" }), 0);
  };

  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <p className="hero-kicker">توصيل مجاني · الدفع عند الاستلام</p>
          <h1>صندوق عطر كامل، هدية جاهزة</h1>
          <p className="hero-sub">خمس قطع في علبة واحدة أنيقة: عطر، عطر صغير، جل استحمام، لوشن وبخاخ للجسم. اختر من أربع تشكيلات.</p>
          <button className="btn" onClick={() => goOrder()}>اطلب الآن</button>
        </div>
        <ul className="hero-strip" aria-label="التشكيلات">
          {PRODUCTS.map((p) => (
            <li key={p.id} className={`theme-${p.theme}`}>
              <a href={`#${p.id}`}>
                <img src={p.open} alt={p.name} />
                <span>{p.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main>
        {PRODUCTS.map((p) => (
          <ProductBand key={p.id} p={p} onOrder={goOrder} />
        ))}

        <section className="inside">
          <h2>ماذا يوجد داخل كل صندوق؟</h2>
          <ul>
            {BOX_CONTENT.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="promises">
            <p><strong>توصيل مجاني</strong> إلى باب منزلك</p>
            <p><strong>الدفع عند الاستلام</strong> بعد أن تتفقد الصندوق</p>
            <p><strong>علبة هدية</strong> مغناطيسية جاهزة للإهداء</p>
          </div>
        </section>

        <section className="order" id="order">
          <div className="order-inner">
            <h2>اطلب صندوقك</h2>
            <p className="order-sub">املأ المعلومات وسنتصل بك لتأكيد الطلب. لا تدفع شيئاً الآن.</p>
            <OrderForm productId={productId} setProductId={setProductId} formRef={formRef} />
          </div>
        </section>
      </main>

      <footer className="foot">جميع الحقوق محفوظة © {new Date().getFullYear()}</footer>
      <button className="sticky-cta" onClick={() => goOrder()}>اطلب الآن · توصيل مجاني</button>
    </>
  );
}
