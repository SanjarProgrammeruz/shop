// ==================== GLOBAL STYLES ====================

export const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; background: #fff; color: #1d1d1d; }
  :root {
    --red: #DB4444;
    --dark: #1d1d1d;
    --gray: #7d8184;
    --light: #f5f5f5;
    --border: #e8e8e8;
  }
  a { text-decoration: none; color: inherit; }
  button { cursor: pointer; border: none; outline: none; font-family: inherit; }
  input { font-family: inherit; outline: none; }
  .page { min-height: 100vh; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .section-label { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
  .section-label::before { content: ''; display: block; width: 16px; height: 36px; background: var(--red); border-radius: 4px; }
  .section-label span { color: var(--red); font-weight: 700; font-size: 15px; font-family: 'Poppins', sans-serif; }
  .section-title { font-size: 32px; font-weight: 700; margin-bottom: 48px; font-family: 'Poppins', sans-serif; }
  .btn-primary { background: var(--red); color: #fff; padding: 14px 32px; border-radius: 4px; font-weight: 600; font-size: 15px; transition: opacity 0.2s; }
  .btn-primary:hover { opacity: 0.88; }
  .btn-outline { background: transparent; color: var(--dark); padding: 12px 28px; border: 2px solid var(--border); border-radius: 4px; font-weight: 500; transition: all 0.2s; }
  .btn-outline:hover { border-color: var(--dark); }
  .product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  @media(max-width:900px){ .product-grid{grid-template-columns:repeat(2,1fr);} }
  @media(max-width:580px){ .product-grid{grid-template-columns:1fr;} }
  .product-card { position: relative; background: #fff; border-radius: 4px; overflow: hidden; transition: box-shadow 0.2s; }
  .product-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.12); }
  .product-img { background: var(--light); height: 200px; display: flex; align-items: center; justify-content: center; font-size: 80px; position: relative; }
  .product-actions { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; gap: 8px; }
  .icon-btn { width: 36px; height: 36px; border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.12); transition: background 0.2s; }
  .icon-btn:hover { background: var(--red); color: #fff; }
  .product-info { padding: 12px; }
  .add-to-cart { width: 100%; background: var(--dark); color: #fff; padding: 12px; font-size: 14px; font-weight: 500; opacity: 0; transition: opacity 0.2s; }
  .product-card:hover .add-to-cart { opacity: 1; }
  .arrow-nav { display: flex; gap: 8px; }
  .arrow-btn { width: 40px; height: 40px; border-radius: 50%; background: var(--light); display: flex; align-items: center; justify-content: center; font-size: 18px; transition: background 0.2s; }
  .arrow-btn:hover { background: var(--red); color: #fff; }
`;
