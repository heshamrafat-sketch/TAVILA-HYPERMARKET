
import React from "react";

const offers = [
  {
    name: "خضروات طازجة",
    description: "اختيارات طازجة لبيتك كل يوم",
    oldPrice: "80",
    price: "65",
    discount: "18%",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "فواكه الموسم",
    description: "طعم طبيعي وانتعاش في كل قطعة",
    oldPrice: "120",
    price: "99",
    discount: "17%",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "منتجات الألبان",
    description: "اختيارات يومية تناسب كل الأسرة",
    oldPrice: "100",
    price: "85",
    discount: "15%",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "مستلزمات المطبخ",
    description: "كل اللي تحتاجه لمطبخك",
    oldPrice: "150",
    price: "125",
    discount: "16%",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=85",
  },
];

export default function OffersSection() {
  return (
    <section className="tavila-offers" dir="rtl">
      <style>{`
        .tavila-offers {
          font-family: 'Alexandria', sans-serif;
          padding: 35px 16px;
          background: #fffaf3;
          color: #252525;
          overflow: hidden;
        }

        .tavila-offers * {
          box-sizing: border-box;
        }

        .tavila-offers-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .tavila-offers-banner {
          background: linear-gradient(120deg, #14532d, #166534);
          border-radius: 24px;
          padding: 28px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          position: relative;
          overflow: hidden;
          margin-bottom: 28px;
        }

        .tavila-offers-banner::after {
          content: '';
          position: absolute;
          width: 190px;
          height: 190px;
          border: 30px solid rgba(255,255,255,.08);
          border-radius: 50%;
          left: -45px;
          top: -65px;
        }

        .tavila-offers-kicker {
          color: #fed7aa;
          font-size: 13px;
          font-weight: 700;
          margin: 0 0 10px;
        }

        .tavila-offers-banner h2 {
          font-size: clamp(22px, 4vw, 34px);
          line-height: 1.5;
          margin: 0 0 8px;
          font-weight: 800;
        }

        .tavila-offers-banner p {
          margin: 0;
          font-size: 14px;
          color: #e5f2e8;
          line-height: 1.8;
        }

        .tavila-offers-badge {
          background: #f97316;
          color: white;
          border-radius: 18px;
          padding: 15px 20px;
          text-align: center;
          font-weight: 800;
          min-width: 100px;
          transform: rotate(-4deg);
          z-index: 1;
        }

        .tavila-offers-badge strong {
          display: block;
          font-size: 30px;
          line-height: 1.2;
        }

        .tavila-offers-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 0 0 18px;
        }

        .tavila-offers-heading h3 {
          font-size: 21px;
          margin: 0;
          font-weight: 800;
          color: #14532d;
        }

        .tavila-offers-heading span {
          color: #f97316;
          font-size: 13px;
          font-weight: 700;
        }

        .tavila-offers-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .tavila-offer-card {
          background: white;
          border: 1px solid #f0e9df;
          border-radius: 18px;
          overflow: hidden;
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .tavila-offer-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(20,83,45,.10);
        }

        .tavila-offer-image {
          position: relative;
          height: 185px;
          background: #f3f4f2;
          overflow: hidden;
        }

        .tavila-offer-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .tavila-offer-discount {
          position: absolute;
          top: 12px;
          right: 12px;
          background: #f97316;
          color: white;
          padding: 6px 10px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
        }

        .tavila-offer-content {
          padding: 15px;
        }

        .tavila-offer-content h4 {
          font-size: 15px;
          margin: 0 0 7px;
          color: #14532d;
          font-weight: 800;
        }

        .tavila-offer-content p {
          color: #777;
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 13px;
        }

        .tavila-offer-prices {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 14px;
        }

        .tavila-offer-new-price {
          color: #f97316;
          font-size: 21px;
          font-weight: 800;
        }

        .tavila-offer-old-price {
          color: #999;
          text-decoration: line-through;
          font-size: 13px;
        }

        .tavila-offer-currency {
          color: #777;
          font-size: 11px;
        }

        .tavila-offer-button {
          display: block;
          width: 100%;
          text-align: center;
          text-decoration: none;
          background: #14532d;
          color: white;
          border-radius: 11px;
          padding: 11px 8px;
          font-size: 13px;
          font-weight: 700;
          transition: background .2s ease;
        }

        .tavila-offer-button:hover {
          background: #f97316;
        }

        .tavila-offers-note {
          margin: 18px 0 0;
          color: #8a8176;
          font-size: 11px;
          text-align: center;
          line-height: 1.8;
        }

        @media (max-width: 900px) {
          .tavila-offers-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
          }

          .tavila-offer-image {
            height: 170px;
          }
        }

        @media (max-width: 480px) {
          .tavila-offers {
            padding: 24px 12px;
          }

          .tavila-offers-banner {
            padding: 20px 16px;
            border-radius: 18px;
          }

          .tavila-offers-badge {
            min-width: 75px;
            padding: 12px 10px;
            font-size: 12px;
          }

          .tavila-offers-badge strong {
            font-size: 24px;
          }

          .tavila-offers-heading h3 {
            font-size: 17px;
          }

          .tavila-offers-heading span {
            font-size: 11px;
          }

          .tavila-offer-image {
            height: 135px;
          }

          .tavila-offer-content {
            padding: 11px;
          }

          .tavila-offer-content h4 {
            font-size: 13px;
          }

          .tavila-offer-new-price {
            font-size: 18px;
          }

          .tavila-offer-old-price {
            font-size: 11px;
          }
        }
      `}</style>

      <div className="tavila-offers-inner">
        <div className="tavila-offers-banner">
          <div>
            <p className="tavila-offers-kicker">TAVILA • عروض مميزة</p>
            <h2>عروض تافيلا اليومية</h2>
            <p>
              وفّر أكتر… وخلّي كل احتياجاتك في مكان واحد
            </p>
          </div>

          <div className="tavila-offers-badge">
            <strong>وفر</strong>
            كل يوم
          </div>
        </div>

        <div className="tavila-offers-heading">
          <h3>اختار عرضك المفضل</h3>
          <span>عروض تستاهل</span>
        </div>

        <div className="tavila-offers-grid">
          {offers.map((offer, index) => (
            <article className="tavila-offer-card" key={index}>
              <div className="tavila-offer-image">
                <img
                  src={offer.image}
                  alt={offer.name}
                  loading="lazy"
                />
                <span className="tavila-offer-discount">
                  خصم {offer.discount}
                </span>
              </div>

              <div className="tavila-offer-content">
                <h4>{offer.name}</h4>
                <p>{offer.description}</p>

                <div className="tavila-offer-prices">
                  <span className="tavila-offer-new-price">
                    {offer.price}
                    <small className="tavila-offer-currency"> جنيه</small>
                  </span>
                  <span className="tavila-offer-old-price">
                    {offer.oldPrice} ج
                  </span>
                </div>

                <a className="tavila-offer-button" href="#products">
                  تسوّق العرض
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="tavila-offers-note">
          الأسعار ونسب الخصم المعروضة تجريبية للتصميم، ويتم تعديلها
          حسب أسعار المنتجات الفعلية قبل النشر.
        </p>
      </div>
    </section>
  );
}
