/**
 * MizanEngine.js - محرك العدالة الرقمية السيادي
 * منظومة يَحْيَىٰ - إصدار 2026
 * "إقامة العدل بالإحسان والمحبة"
 */

class MizanEngine {
    constructor() {
        this.ulfaIndex = 0; // مقياس الألفة (0-100)
        this.auditsLog = [];
        this.revivals = [];
        this.peaceNotifications = [];
    }

    // ==========================================
    // 1. بروتوكول التدقيق (AUDIT PROTOCOL)
    // ==========================================
    async runAudit(requestData, marketReference) {
        console.log("🔍 بدء التدقيق في سجل النزاهة الرقمي...");
        
        const fairMargin = marketReference.averagePrice * 0.10; // هامش وكالة 10%
        const difference = requestData.price - marketReference.averagePrice;
        const isFair = difference <= fairMargin;
        
        const auditRecord = {
            timestamp: new Date().toISOString(),
            product: requestData.product,
            requestedPrice: requestData.price,
            marketPrice: marketReference.averagePrice,
            difference: difference,
            isFair: isFair,
            status: isFair ? "SUCCESS" : "REVIVAL_REQUIRED",
            code: isFair ? "FAIR_PRICE" : "PRICE_HIGH"
        };
        
        this.auditsLog.push(auditRecord);
        return auditRecord;
    }

    // ==========================================
    // 2. بروتوكول التفسير (EXPLAIN PROTOCOL)
    // بالعامية المصرية - Voice First
    // ==========================================
    generateAmmiyaExplanation(auditResult) {
        const explanations = {
            FAIR_PRICE: {
                text: `زي الفل، السعر ده هو الأقل المتاح دلوقت كوكيل عنك. الله يرضى عنك.`,
                voiceMessage: "zay_elfell_assaar_da_hwa_alakall",
                emoji: "✅"
            },
            PRICE_HIGH: {
                text: `السعر ده فيه زيادة ${auditResult.difference} جنيه عن سوق العبور. إحنا دورنالك على حاجة أرخص.`,
                voiceMessage: "assaar_da_fee_zeyada",
                emoji: "⚠️"
            },
            OUT_OF_STOCK: {
                text: `المنتج ده مش متوفر دلوقت، بس ملقينالك بديل أحسن وأرخص من أسرة منتجة موثوقة.`,
                voiceMessage: "almonttaj_da_mesh_motawaffar",
                emoji: "🔄"
            }
        };
        
        const key = auditResult.code || "FAIR_PRICE";
        return explanations[key] || explanations.FAIR_PRICE;
    }

    // ==========================================
    // 3. بروتوكول الإحياء (REVIVAL PROTOCOL)
    // تحويل العائق إلى فرصة تمكينية
    // ==========================================
    async triggerRevival(auditResult) {
        console.log("🔄 تفعيل مسار الإحياء (Revival Path)...");
        
        if (auditResult.isFair) {
            return { status: "NO_REVIVAL_NEEDED", message: "السعر عادل" };
        }
        
        // البحث عن موردين بدلاء
        const alternatives = await this.searchAlternativeSuppliers(
            auditResult.product,
            auditResult.marketPrice
        );
        
        const revivalRecord = {
            originalRequest: auditResult,
            alternativeSuppliers: alternatives,
            savingsPercentage: 30,
            timestamp: new Date().toISOString(),
            status: "REVIVAL_ACTIVATED"
        };
        
        this.revivals.push(revivalRecord);
        this.incrementUlfaIndex(15); // زيادة مقياس الألفة عند توفير بديل
        
        return revivalRecord;
    }

    // ==========================================
    // 4. محرك البحث عن الموردين البدلاء
    // (Alternative Suppliers Search Engine)
    // ==========================================
    async searchAlternativeSuppliers(product, marketPrice) {
        console.log(`🏪 البحث عن موردين بدلاء لـ: ${product}`);
        
        // محاكاة قاعدة بيانات الموردين المراقبة بـ Vision AI
        const suppliers = [
            {
                name: "سوق العبور - مورد معتمد #1",
                location: "القاهرة",
                price: Math.round(marketPrice * 0.75), // توفير 25%
                quality: "عالية",
                visionAI_verified: true,
                savingsPercentage: 25,
                rating: 4.8
            },
            {
                name: "أسرة منتجة - الإسكندرية",
                location: "الإسكندرية",
                price: Math.round(marketPrice * 0.70), // توفير 30%
                quality: "عالية جداً",
                visionAI_verified: true,
                savingsPercentage: 30,
                rating: 4.9
            },
            {
                name: "تعاونية قروية موثوقة",
                location: "محافظات الوجه القبلي",
                price: Math.round(marketPrice * 0.68), // توفير 32%
                quality: "عالية",
                visionAI_verified: true,
                savingsPercentage: 32,
                rating: 4.7
            }
        ];
        
        return suppliers.filter(s => s.price <= marketPrice * 0.85);
    }

    // ==========================================
    // 5. مقياس الألفة والسكينة
    // (Ulfa & Sakinah Metrics)
    // ==========================================
    incrementUlfaIndex(points) {
        this.ulfaIndex = Math.min(100, this.ulfaIndex + points);
        console.log(`📈 مقياس الألفة الآن: ${this.ulfaIndex}/100`);
    }

    decrementUlfaIndex(points) {
        this.ulfaIndex = Math.max(0, this.ulfaIndex - points);
        console.log(`📉 مقياس الألفة الآن: ${this.ulfaIndex}/100`);
    }

    getUlfaStatus() {
        if (this.ulfaIndex >= 80) return "🌟 ثقة عالية جداً";
        if (this.ulfaIndex >= 60) return "😊 ثقة جيدة";
        if (this.ulfaIndex >= 40) return "😐 ثقة متوسطة";
        return "⚠️ ثقة منخفضة - نحتاج تحسين";
    }

    // ==========================================
    // 6. بروتوكول السكينة (PEACE PROTOCOL)
    // التعامل مع الضغط والقلق الرقمي
    // ==========================================
    peaceResponse(pressureLevel = "high") {
        const peaceMessages = {
            high: "🕯️ هذا شعور وليس خطر؛ النظام يعمل لصالحك. خذ نفس عميق.",
            medium: "😌 لا تقلق، كل شيء تحت السيطرة والعدل في الطريق.",
            low: "✨ كل شيء بخير. الله معك."
        };
        
        const message = peaceMessages[pressureLevel] || peaceMessages.medium;
        this.peaceNotifications.push({
            message: message,
            timestamp: new Date().toISOString(),
            pressureLevel: pressureLevel
        });
        
        console.log(`%c${message}", "color: #1a2a6c; font-weight: bold; font-size: 14px;");
        return message;
    }

    // ==========================================
    // 7. دالة التحقق الشاملة (Unified Validation)
    // ==========================================
    async validateOrder(orderData, marketReference) {
        console.log("🔐 بدء التحقق الشامل من الطلب...");
        
        // الخطوة 1: التدقيق
        const auditResult = await this.runAudit(orderData, marketReference);
        
        // الخطوة 2: التفسير
        const explanation = this.generateAmmiyaExplanation(auditResult);
        
        // الخطوة 3: الإحياء (إن لزم الأمر)
        let revival = null;
        if (!auditResult.isFair) {
            revival = await this.triggerRevival(auditResult);
            this.peaceResponse("high");
        } else {
            this.incrementUlfaIndex(10);
        }
        
        return {
            audit: auditResult,
            explanation: explanation,
            revival: revival,
            ulfaIndex: this.ulfaIndex,
            ulfaStatus: this.getUlfaStatus(),
            finalStatus: auditResult.isFair ? "APPROVED" : "REVIVED_WITH_ALTERNATIVES"
        };
    }

    // ==========================================
    // 8. لوحة معلومات الشفافية
    // (Transparency Dashboard Data)
    // ==========================================
    getDashboardMetrics() {
        return {
            totalAudits: this.auditsLog.length,
            totalRevivals: this.revivals.length,
            ulfaIndex: this.ulfaIndex,
            ulfaStatus: this.getUlfaStatus(),
            averageSavings: this.revivals.length > 0 
                ? (this.revivals.reduce((sum, r) => sum + (r.savingsPercentage || 0), 0) / this.revivals.length)
                : 0,
            peaceNotificationsCount: this.peaceNotifications.length,
            systemHealth: this.ulfaIndex >= 70 ? "صحي جداً ✅" : "يحتاج تحسين ⚠️"
        };
    }
}

export default MizanEngine;