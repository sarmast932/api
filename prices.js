// api/prices.js
export default async function handler(req, res) {
    // تنظیم هدر CORS برای اجازه دسترسی از هر جایی
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    try {
        // دریافت قیمت طلا
        const goldResponse = await fetch('https://inv.charisma.ir/pub/Plans/Gold');
        const goldData = await goldResponse.json();
        
        // دریافت قیمت نقره
        const silverResponse = await fetch('https://inv.charisma.ir/pub/Plans/silver');
        const silverData = await silverResponse.json();
        
        // ارسال داده‌ها به صورت ترکیبی
        res.status(200).json({
            gold: goldData,
            silver: silverData,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'خطا در دریافت اطلاعات' });
    }
}
