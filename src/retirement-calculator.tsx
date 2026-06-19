import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator, TrendingUp, Target, ChevronDown, ChevronUp, Phone,
  MessageCircle, AlertCircle, Sparkles, Wallet, Printer, Share2,
  LineChart as LineIcon, Award, Users, Shield, Clock, CheckCircle2,
  Star,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  AreaChart, Area, Legend, ReferenceLine, CartesianGrid,
} from 'recharts';
import { motion, animate, AnimatePresence } from 'framer-motion';

// ============ 多語言字典 ============
const T: any = {
  zh: {
    locale: 'zh-HK',
    headerLabel: '退休規劃計算器',
    headerTitle: '30秒知你夠唔夠退休',
    headerSub: '專業認可退休顧問為你計算',
    inputTitle: '輸入你嘅資料',
    currentAge: '現時年齡',
    retireAge: '目標退休年齡',
    monthlyExpense: '現時每月基本開支（包括住屋、飲食、交通、娛樂等）',
    currentMpf: '現時 MPF 結餘',
    monthlyMpf: '每月 MPF 總供款',
    mpfHint: '自己+公司',
    currentCash: '現有現金 / 投資儲備',
    cashHint: '股票、基金、定存等',
    advancedToggle: '進階假設參數',
    lifeExpectancy: '預期壽命',
    inflation: '每年通脹率',
    mpfReturn: 'MPF 平均回報',
    planReturn: '儲蓄計劃預期回報',
    advancedNote: '預設值參考香港過去20年平均數據，僅供參考',
    calcBtn: '立即計算我嘅退休缺口 →',
    yearsOld: '歲',
    wan: '萬',
    print: '儲存 / 列印 PDF',
    share: '分享結果',
    calcDate: '計算日期',
    progressTitle: '你嘅退休準備進度',
    progressDesc: '已準備 {pct}% · 距離目標仲差',
    progressDone: '🎉 恭喜！你嘅退休準備已經達標！',
    needTitle: '你 {age} 歲退休時需要',
    needDesc: '到時每月開支將相當於 {amt}（受 {inf}% 通脹影響），需支撐 {m} 年退休生活',
    needPower: '💡 相當於今日嘅 {amt} 購買力',
    analysisTitle: '你嘅退休準備分析',
    barNeed: '退休所需',
    barMpf: 'MPF 預計',
    barCash: '現金增值',
    barGap: '缺口',
    mpfFuture: 'MPF 將來總值',
    cashFuture: '現金增值總額',
    growthTitle: '資產增長預測曲線',
    growthSub: '由 {a} 歲至 {b} 歲（單位：萬）',
    age: '年齡',
    targetLine: '目標 {n}萬',
    growthTip: '💡 紅色虛線為退休目標。藍綠橙色面積分別代表 MPF、現金、新儲蓄計劃嘅累積。',
    gapTitle: '你嘅退休缺口',
    gapDesc: '即係除咗MPF同現有儲備外，仲需要額外準備嘅金額',
    gapZero: '你嘅準備已經足夠應付退休生活',
    urgencyTitle: '⏰ 越早起步，越輕鬆',
    urgencyDesc: '如果延後 1 年起步，每月需要多供',
    urgencyExtra: '5 年後再起步？月供將大增 {amt}！',
    solutionLabel: '專屬方案建議',
    solutionTitle: '解決方案建議',
    solutionLead: '由今日起，每月只需儲蓄',
    solutionMid: '參加合適嘅長期儲蓄計劃，預期 {r}% 年回報',
    solutionTail: '只需持續供款 {y} 年',
    solutionTailExt: '，之後讓資金繼續增值至 {age} 歲',
    solutionEnd: '，即可達成退休目標',
    solutionTip: '部分計劃更可提供身故保障，令你儲蓄之餘亦有保障，是常見嘅退休部署工具之一',
    qdapTip: '合資格年金保費可扣稅最多 $60,000/年，邊儲蓄邊慳稅',
    waBtn: 'WhatsApp 預約免費諮詢',
    callBtn: '立即致電 9225 9485',
    leadTitle: '想收到屬於你嘅專屬退休方案？',
    leadDesc: '免費諮詢 · 無任何義務 · 嚴格保密',
    leadName: '稱呼',
    leadPhone: 'WhatsApp / 電話',
    leadNamePh: '例：陳先生',
    leadPhonePh: '例：9123 4567',
    leadSubmit: '免費發送方案 →',
    leadDone: '✅ 已收到！Alvis 將喺 1 個工作天內聯絡你',
    trustTitle: '信任之選',
    trust1: '800+',
    trust1d: '香港家庭信賴',
    trust2: 'MDRT',
    trust2d: '百萬圓桌會員',
    trust3: '19年+',
    trust3d: '專業經驗',
    testimonialTitle: '客戶真實分享',
    test1: '"Alvis 幫我清晰計出退休缺口，方案非常實用，已介紹咗成個 family 畀佢。"',
    test1n: '— Mrs. Wong, 42歲',
    test2: '"專業、有耐心、唔 hard sell。每次見面都學到新嘢。"',
    test2n: '— Mr. Lee, 35歲',
    test3: '"佢處理 claim 都好快手，買保險最緊要找個信得過嘅顧問。"',
    test3n: '— Ms. Cheung, 50歲',
    disclaimerTitle: '免責聲明',
    disclaimer: '以上計算結果僅供參考，並非投資或財務建議。實際回報受市場波動影響，可升可跌。任何保險產品詳情以保單條款為準。建議與認可顧問詳細討論你嘅個人需要。',
    footerName: 'Alvis Yau',
    footerTitle: '資深保險經紀 | 認可退休顧問 (QRA)',
    footerLicense: '保險經紀牌照號碼：IE8956',
    footerPhone: '📱 9225 9485',
    footerCopy: '© 2026 All Rights Reserved',
    waMsg: (d: any) => `Hi Alvis，我啱啱用咗你個退休計算器：

👤 我${d.age}歲，計劃${d.retireAge}歲退休
💰 退休所需：${d.totalNeed}
📊 MPF + 現金預計：${d.haveTotal}
⚠️ 退休缺口：${d.gap}
✅ 建議月供：${d.monthly} × ${d.years}年

想了解多啲適合我嘅計劃 🙏`,
    leadWaMsg: (d: any) => `Hi Alvis，我係 ${d.name}，啱啱用咗退休計算器：
缺口 ${d.gap}、建議月供 ${d.monthly} × ${d.years}年。
請聯絡我（${d.phone}）了解詳情，謝謝！`,
  },
  cn: {
    locale: 'zh-CN',
    headerLabel: '退休规划计算器',
    headerTitle: '30秒知道你够不够退休',
    headerSub: '专业认可退休顾问为你计算',
    inputTitle: '输入你的资料',
    currentAge: '当前年龄',
    retireAge: '目标退休年龄',
    monthlyExpense: '当前每月基本开支（包括住房、饮食、交通、娱乐等）',
    currentMpf: '当前 MPF 结余',
    monthlyMpf: '每月 MPF 总供款',
    mpfHint: '自己+公司',
    currentCash: '现有现金 / 投资储备',
    cashHint: '股票、基金、定存等',
    advancedToggle: '高级假设参数',
    lifeExpectancy: '预期寿命',
    inflation: '每年通胀率',
    mpfReturn: 'MPF 平均回报',
    planReturn: '储蓄计划预期回报',
    advancedNote: '预设值参考香港过去20年平均数据，仅供参考',
    calcBtn: '立即计算我的退休缺口 →',
    yearsOld: '岁',
    wan: '万',
    print: '保存 / 打印 PDF',
    share: '分享结果',
    calcDate: '计算日期',
    progressTitle: '你的退休准备进度',
    progressDesc: '已准备 {pct}% · 距离目标还差',
    progressDone: '🎉 恭喜！你的退休准备已经达标！',
    needTitle: '你 {age} 岁退休时需要',
    needDesc: '届时每月开支将相当于 {amt}（受 {inf}% 通胀影响），需支撑 {m} 年退休生活',
    needPower: '💡 相当于今天的 {amt} 购买力',
    analysisTitle: '你的退休准备分析',
    barNeed: '退休所需',
    barMpf: 'MPF 预计',
    barCash: '现金增值',
    barGap: '缺口',
    mpfFuture: 'MPF 将来总值',
    cashFuture: '现金增值总额',
    growthTitle: '资产增长预测曲线',
    growthSub: '由 {a} 岁至 {b} 岁（单位：万）',
    age: '年龄',
    targetLine: '目标 {n}万',
    growthTip: '💡 红色虚线为退休目标。蓝绿橙三色面积分别代表 MPF、现金、新储蓄计划的累积。',
    gapTitle: '你的退休缺口',
    gapDesc: '即除了 MPF 和现有储备外，还需要额外准备的金额',
    gapZero: '你的准备已经足够应付退休生活',
    urgencyTitle: '⏰ 越早起步，越轻松',
    urgencyDesc: '如果延后 1 年起步，每月需要多供',
    urgencyExtra: '5 年后再起步？月供将大增 {amt}！',
    solutionLabel: '专属方案建议',
    solutionTitle: '解决方案建议',
    solutionLead: '从今天起，每月只需储蓄',
    solutionMid: '参加合适的长期储蓄计划，预期 {r}% 年回报',
    solutionTail: '只需持续供款 {y} 年',
    solutionTailExt: '，之后让资金继续增值至 {age} 岁',
    solutionEnd: '，即可达成退休目标',
    solutionTip: '部分计划更可提供身故保障，让你储蓄之余亦有保障，是常见的退休部署工具之一',
    qdapTip: '合资格年金保费可扣税最多 $60,000/年，边储蓄边省税',
    waBtn: 'WhatsApp 预约免费咨询',
    callBtn: '立即致电 9225 9485',
    leadTitle: '想收到属于你的专属退休方案？',
    leadDesc: '免费咨询 · 无任何义务 · 严格保密',
    leadName: '称呼',
    leadPhone: 'WhatsApp / 电话',
    leadNamePh: '例：陈先生',
    leadPhonePh: '例：9123 4567',
    leadSubmit: '免费发送方案 →',
    leadDone: '✅ 已收到！Alvis 将在 1 个工作日内联系你',
    trustTitle: '信任之选',
    trust1: '800+',
    trust1d: '香港家庭信赖',
    trust2: 'MDRT',
    trust2d: '百万圆桌会员',
    trust3: '19年+',
    trust3d: '专业经验',
    testimonialTitle: '客户真实分享',
    test1: '"Alvis 帮我清晰算出退休缺口，方案非常实用，已介绍了整个家庭给他。"',
    test1n: '— Mrs. Wong, 42岁',
    test2: '"专业、有耐心、不 hard sell。每次见面都学到新东西。"',
    test2n: '— Mr. Lee, 35岁',
    test3: '"他处理 claim 都很快，买保险最重要找个信得过的顾问。"',
    test3n: '— Ms. Cheung, 50岁',
    disclaimerTitle: '免责声明',
    disclaimer: '以上计算结果仅供参考，并非投资或财务建议。实际回报受市场波动影响，可升可跌。任何保险产品详情以保单条款为准。建议与认可顾问详细讨论你的个人需要。',
    footerName: 'Alvis Yau',
    footerTitle: '资深保险经纪 | 认可退休顾问 (QRA)',
    footerLicense: '保险经纪牌照号码：IE8956',
    footerPhone: '📱 9225 9485',
    footerCopy: '© 2026 All Rights Reserved',
    waMsg: (d: any) => `Hi Alvis，我刚刚用了你的退休计算器：

👤 我${d.age}岁，计划${d.retireAge}岁退休
💰 退休所需：${d.totalNeed}
📊 MPF + 现金预计：${d.haveTotal}
⚠️ 退休缺口：${d.gap}
✅ 建议月供：${d.monthly} × ${d.years}年

想了解更多适合我的计划 🙏`,
    leadWaMsg: (d: any) => `Hi Alvis，我是 ${d.name}，刚刚用了退休计算器：
缺口 ${d.gap}、建议月供 ${d.monthly} × ${d.years}年。
请联系我（${d.phone}）了解详情，谢谢！`,
  },
};

// ============ 數字動畫組件 ============
function AnimatedNumber({ value, formatter, duration = 1.4 }: any) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [value, duration]);
  return <>{formatter(display)}</>;
}

// ============ 計算引擎 ============
function calcMonthlySaving({
  currentAge, retireAge, monthlyExpense, currentMpf, monthlyMpf, currentCash,
  lifeExpectancy, inflation, mpfReturn, planReturn,
}: any) {
  const n = Math.max(1, retireAge - currentAge);
  const m = Math.max(1, lifeExpectancy - retireAge);
  const inf = inflation / 100;
  const rMpf = mpfReturn / 100;
  const rPlan = planReturn / 100;
  const rCash = 0.03;
  const rRetire = 0.03;

  let savingYears;
  if (currentAge < 30) savingYears = Math.min(n, 25);
  else if (currentAge < 40) savingYears = Math.min(n, 20);
  else if (currentAge < 50) savingYears = Math.min(n, 15);
  else savingYears = n;

  const firstYearNeed = monthlyExpense * 12 * Math.pow(1 + inf, n);
  const realRate = (1 + rRetire) / (1 + inf) - 1;
  const totalNeed = Math.abs(realRate) < 0.0001
    ? firstYearNeed * m
    : (firstYearNeed * (1 - Math.pow(1 + realRate, -m))) / realRate;

  const fvMpf =
    currentMpf * 10000 * Math.pow(1 + rMpf, n) +
    monthlyMpf * ((Math.pow(1 + rMpf / 12, 12 * n) - 1) / (rMpf / 12));
  const fvCash = currentCash * 10000 * Math.pow(1 + rCash, n);
  const gap = Math.max(0, totalNeed - fvMpf - fvCash);

  const monthlyRate = rPlan / 12;
  const savingMonths = savingYears * 12;
  const remainYears = n - savingYears;
  const annuityFactor = (Math.pow(1 + monthlyRate, savingMonths) - 1) / monthlyRate;
  const compoundAfter = Math.pow(1 + rPlan, remainYears);
  const monthlySaving = gap > 0 ? gap / (annuityFactor * compoundAfter) : 0;

  return { n, m, savingYears, totalNeed, fvMpf, fvCash, gap, monthlySaving, firstYearNeed };
}

// ============ 主組件 ============
export default function RetirementCalculator() {
  const [lang, setLang] = useState<'zh' | 'cn'>('zh');
  const t = T[lang];

  const [currentAge, setCurrentAge] = useState(35);
  const [retireAge, setRetireAge] = useState(65);
  const [monthlyExpense, setMonthlyExpense] = useState(20000);
  const [currentMpf, setCurrentMpf] = useState(30);
  const [monthlyMpf, setMonthlyMpf] = useState(3000);
  const [currentCash, setCurrentCash] = useState(50);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [lifeExpectancy, setLifeExpectancy] = useState(88);
  const [inflation, setInflation] = useState(2.1);
  const [mpfReturn, setMpfReturn] = useState(5);
  const [planReturn, setPlanReturn] = useState(5);

  const [showResult, setShowResult] = useState(false);
  const [shareMsg, setShareMsg] = useState('');

  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadDone, setLeadDone] = useState(false);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTestimonialIdx((i) => (i + 1) % 3), 4500);
    return () => clearInterval(id);
  }, []);

  const params = {
    currentAge, retireAge, monthlyExpense, currentMpf, monthlyMpf, currentCash,
    lifeExpectancy, inflation, mpfReturn, planReturn,
  };
  const result = useMemo(() => calcMonthlySaving(params), [
    currentAge, retireAge, monthlyExpense, currentMpf, monthlyMpf, currentCash,
    lifeExpectancy, inflation, mpfReturn, planReturn,
  ]);

  const delay1 = useMemo(() => {
    if (currentAge + 1 >= retireAge) return null;
    return calcMonthlySaving({ ...params, currentAge: currentAge + 1 });
  }, [currentAge, retireAge, monthlyExpense, currentMpf, monthlyMpf, currentCash,
      lifeExpectancy, inflation, mpfReturn, planReturn]);

  const delay5 = useMemo(() => {
    if (currentAge + 5 >= retireAge) return null;
    return calcMonthlySaving({ ...params, currentAge: currentAge + 5 });
  }, [currentAge, retireAge, monthlyExpense, currentMpf, monthlyMpf, currentCash,
      lifeExpectancy, inflation, mpfReturn, planReturn]);

  const growthData = useMemo(() => {
    const arr: any[] = [];
    let mpfVal = currentMpf * 10000;
    let cashVal = currentCash * 10000;
    let planVal = 0;
    const rMpf = mpfReturn / 100;
    const rPlan = planReturn / 100;
    arr.push({ age: currentAge, MPF: Math.round(mpfVal / 10000), Cash: Math.round(cashVal / 10000), Plan: 0 });
    for (let yr = 1; yr <= result.n; yr++) {
      for (let mo = 0; mo < 12; mo++) {
        mpfVal = mpfVal * (1 + rMpf / 12) + monthlyMpf;
        const contrib = yr <= result.savingYears ? result.monthlySaving : 0;
        planVal = planVal * (1 + rPlan / 12) + contrib;
      }
      cashVal = cashVal * 1.03;
      arr.push({
        age: currentAge + yr,
        MPF: Math.round(mpfVal / 10000),
        Cash: Math.round(cashVal / 10000),
        Plan: Math.round(planVal / 10000),
      });
    }
    return arr;
  }, [currentAge, currentMpf, currentCash, monthlyMpf, mpfReturn, planReturn,
      result.n, result.savingYears, result.monthlySaving]);

  const formatWan = (num: number) => {
    const wan = num / 10000;
    if (wan >= 10000) return `${(wan / 10000).toFixed(2)}${lang === 'zh' ? '億' : '亿'}`;
    if (wan >= 1000) return `${Math.round(wan).toLocaleString()}${t.wan}`;
    return `${wan.toFixed(1)}${t.wan}`;
  };
  const formatMoney = (num: number) => `$${Math.round(num).toLocaleString()}`;
  const formatWanFromValue = (v: number) => formatWan(v);

  const havePct = Math.min(100, ((result.fvMpf + result.fvCash) / result.totalNeed) * 100);
  const monthlyExpenseAtRetire = monthlyExpense * Math.pow(1 + inflation / 100, result.n);
  const todayPower = result.totalNeed / Math.pow(1 + inflation / 100, result.n);

  const today = new Date().toLocaleDateString(t.locale, {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  const buildWaUrl = (withLead = false) => {
    const data = {
      age: currentAge,
      retireAge,
      totalNeed: formatWan(result.totalNeed),
      haveTotal: formatWan(result.fvMpf + result.fvCash),
      gap: formatWan(result.gap),
      monthly: formatMoney(result.monthlySaving),
      years: result.savingYears,
      name: leadName,
      phone: leadPhone,
    };
    const msg = withLead ? t.leadWaMsg(data) : t.waMsg(data);
    return `https://wa.me/85292259485?text=${encodeURIComponent(msg)}`;
  };

  const handleCalculate = () => {
    setShowResult(true);
    setTimeout(() => {
      document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handlePrint = () => window.print();

  const handleShare = async () => {
    const data = {
      age: currentAge, retireAge,
      totalNeed: formatWan(result.totalNeed),
      haveTotal: formatWan(result.fvMpf + result.fvCash),
      gap: formatWan(result.gap),
      monthly: formatMoney(result.monthlySaving),
      years: result.savingYears,
    };
    const text = t.waMsg(data);
    if (typeof navigator !== 'undefined' && (navigator as any).share) {
      try { await (navigator as any).share({ text }); return; } catch (e) {}
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareMsg(lang === 'zh' ? '✅ 結果已複製' : '✅ 结果已复制');
      setTimeout(() => setShareMsg(''), 2500);
    } catch (e) {
      setShareMsg(lang === 'zh' ? '⚠️ 請手動截圖' : '⚠️ 请手动截图');
      setTimeout(() => setShareMsg(''), 2500);
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;
    setLeadDone(true);
    setTimeout(() => {
      window.open(buildWaUrl(true), '_blank');
    }, 800);
  };

  const chartData = [
    { name: t.barNeed, value: Math.round(result.totalNeed / 10000), fill: '#ef4444' },
    { name: t.barMpf, value: Math.round(result.fvMpf / 10000), fill: '#10b981' },
    { name: t.barCash, value: Math.round(result.fvCash / 10000), fill: '#3b82f6' },
    { name: t.barGap, value: Math.round(result.gap / 10000), fill: '#f59e0b' },
  ];
  const targetWan = Math.round(result.totalNeed / 10000);

  const testimonials = [
    { text: t.test1, name: t.test1n },
    { text: t.test2, name: t.test2n },
    { text: t.test3, name: t.test3n },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 rounded-2xl overflow-hidden">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          .print-shadow-none { box-shadow: none !important; }
          .print-single-col { display: block !important; }
          .print-sticky-off { position: static !important; }
        }
        input[type=range] { -webkit-appearance: none; appearance: none; height: 6px; background: #e5e7eb; border-radius: 999px; outline: none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 22px; height: 22px; background: linear-gradient(135deg, #16a34a, #059669); border-radius: 50%; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.2); border: 2px solid white; }
        input[type=range]::-moz-range-thumb { width: 22px; height: 22px; background: linear-gradient(135deg, #16a34a, #059669); border-radius: 50%; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.2); border: 2px solid white; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .shimmer-text {
          background: linear-gradient(90deg, #fde68a 0%, #fbbf24 25%, #fef3c7 50%, #fbbf24 75%, #fde68a 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 4s linear infinite;
        }
        @keyframes float-orb {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -15px) scale(1.1); }
        }
        .orb-1 { animation: float-orb 8s ease-in-out infinite; }
        .orb-2 { animation: float-orb 10s ease-in-out infinite reverse; }
      `}</style>

      {/* 🆕 外層容器：手機 md，iPad 直向 2xl，iPad 橫向 6xl */}
      <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto bg-white shadow-xl print-shadow-none">

        {/* ========== Header ========== */}
        <div className="bg-gradient-to-br from-green-700 to-emerald-800 text-white p-6 md:p-8 lg:p-10 pb-8 md:pb-12 lg:pb-16 relative">
          <div className="absolute top-4 right-4 md:top-6 md:right-6 flex gap-1 bg-white/15 backdrop-blur rounded-full p-1 no-print">
            <button
              onClick={() => setLang('zh')}
              className={`px-3 py-1 text-xs font-medium rounded-full transition ${lang === 'zh' ? 'bg-white text-green-700' : 'text-white'}`}
            >🇭🇰 繁</button>
            <button
              onClick={() => setLang('cn')}
              className={`px-3 py-1 text-xs font-medium rounded-full transition ${lang === 'cn' ? 'bg-white text-green-700' : 'text-white'}`}
            >🇨🇳 简</button>
          </div>

          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-yellow-300" />
            <span className="text-xs md:text-sm font-medium tracking-wider opacity-90">{t.headerLabel}</span>
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug mb-1">{t.headerTitle}</h1>
          <p className="text-sm md:text-base opacity-80">{t.headerSub}</p>
        </div>

        {/* ========== 兩欄容器 (只喺 lg+ 生效) ========== */}
        <div className="px-5 md:px-8 -mt-4 md:-mt-8 pb-8 relative">
          <div className={`grid gap-4 md:gap-6 ${
            showResult
              ? 'lg:grid-cols-[360px_1fr]'
              : 'lg:grid-cols-1 lg:max-w-2xl lg:mx-auto'
          }`}>

            {/* ========== 左欄：Input ========== */}
            <div className={`${showResult ? 'lg:sticky lg:top-4 lg:self-start lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto print-sticky-off' : ''} no-print`}>
              <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Calculator className="w-5 h-5 text-green-600" />
                  <h2 className="font-bold text-slate-800 md:text-lg">{t.inputTitle}</h2>
                </div>

                <SliderField
                  label={t.currentAge} value={currentAge} onChange={setCurrentAge}
                  min={20} max={70} suffix={t.yearsOld}
                />
                <SliderField
                  label={t.retireAge} value={retireAge} onChange={setRetireAge}
                  min={Math.max(currentAge + 1, 50)} max={75} suffix={t.yearsOld}
                />
                <SliderField
                  label={t.monthlyExpense} value={monthlyExpense} onChange={setMonthlyExpense}
                  min={5000} max={80000} step={1000} suffix="" prefix="HK$"
                  displayValue={monthlyExpense.toLocaleString()}
                />

                <div className="grid grid-cols-2 gap-3">
                  <InputField label={t.currentMpf} value={currentMpf} onChange={setCurrentMpf} suffix={t.wan} />
                  <InputField label={t.monthlyMpf} value={monthlyMpf} onChange={setMonthlyMpf} prefix="$" hint={t.mpfHint} />
                </div>

                <InputField label={t.currentCash} value={currentCash} onChange={setCurrentCash} suffix={t.wan} hint={t.cashHint} />

                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full flex items-center justify-between text-sm text-slate-600 hover:text-green-600 py-2 border-t border-slate-100"
                >
                  <span className="font-medium">{t.advancedToggle}</span>
                  {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {showAdvanced && (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-2 gap-3">
                      <InputField label={t.lifeExpectancy} value={lifeExpectancy} onChange={setLifeExpectancy} suffix={t.yearsOld} />
                      <InputField label={t.inflation} value={inflation} onChange={setInflation} suffix="%" step="0.1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <InputField label={t.mpfReturn} value={mpfReturn} onChange={setMpfReturn} suffix="%" step="0.1" />
                      <InputField label={t.planReturn} value={planReturn} onChange={setPlanReturn} suffix="%" step="0.1" />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{t.advancedNote}</p>
                  </div>
                )}

                <button
                  onClick={handleCalculate}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 rounded-xl shadow-md transition-all active:scale-95"
                >
                  {t.calcBtn}
                </button>
              </div>
            </div>

            {/* ========== 右欄：Result ========== */}
            {showResult && (
              <div id="result-section" className="space-y-4 min-w-0">

                {/* 日期 + Ref */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {t.calcDate}：{today}
                  </span>
                  <span className="text-slate-400">Ref: {Date.now().toString().slice(-6)}</span>
                </div>

                {/* 列印 + 分享 */}
                <div className="flex gap-2 no-print">
                  <button onClick={handlePrint} className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium py-2.5 rounded-xl">
                    <Printer className="w-4 h-4" />{t.print}
                  </button>
                  <button onClick={handleShare} className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium py-2.5 rounded-xl border border-slate-200">
                    <Share2 className="w-4 h-4" />{t.share}
                  </button>
                </div>
                {shareMsg && <div className="text-center text-sm text-emerald-700 bg-emerald-50 py-2 rounded-lg no-print">{shareMsg}</div>}

                {/* 🆕 進度 + 需要（iPad 橫向雙欄，直向單欄） */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* 進度 */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Target className="w-5 h-5 text-green-600" />
                        {t.progressTitle}
                      </h3>
                      <span className="text-2xl font-bold text-green-600">
                        <AnimatedNumber value={havePct} formatter={(v: number) => `${v.toFixed(0)}%`} />
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${havePct}%` }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </motion.div>
                    </div>
                    <p className="text-xs text-slate-600 mt-2">
                      {havePct >= 100 ? t.progressDone : `${t.progressDesc.replace('{pct}', havePct.toFixed(0))} ${formatWan(result.gap)}`}
                    </p>
                  </div>

                  {/* 退休需要 */}
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-100 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="w-5 h-5 text-red-600" />
                      <span className="text-sm font-medium text-red-900">
                        {t.needTitle.replace('{age}', retireAge)}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-red-700 mb-2">
                      <AnimatedNumber value={result.totalNeed} formatter={formatWanFromValue} />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {t.needDesc
                        .replace('{amt}', formatMoney(monthlyExpenseAtRetire))
                        .replace('{inf}', inflation)
                        .replace('{m}', result.m)}
                    </p>
                    <p className="text-xs text-red-700 mt-2 font-medium">
                      {t.needPower.replace('{amt}', formatWan(todayPower))}
                    </p>
                  </div>
                </div>

                {/* Bar Chart（iPad 加大高度） */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    {t.analysisTitle}
                  </h3>
                  <div className="w-full h-56 md:h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 10 }} />
                        <Tooltip formatter={(v: any) => `${v.toLocaleString()} ${t.wan}`} />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={1200}>
                          {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <Stat label={t.mpfFuture} value={formatWan(result.fvMpf)} color="text-emerald-600" />
                    <Stat label={t.cashFuture} value={formatWan(result.fvCash)} color="text-blue-600" />
                  </div>
                </div>

                {/* Area Chart（iPad 加大到 h-96） */}
                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                    <LineIcon className="w-5 h-5 text-green-600" />
                    {t.growthTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    {t.growthSub.replace('{a}', currentAge).replace('{b}', retireAge)}
                  </p>
                  <div className="w-full h-64 md:h-80 lg:h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData} margin={{ top: 10, right: 5, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.85} /><stop offset="95%" stopColor="#10b981" stopOpacity={0.4} /></linearGradient>
                          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.85} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4} /></linearGradient>
                          <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.85} /><stop offset="95%" stopColor="#f59e0b" stopOpacity={0.4} /></linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="age" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 10 }} />
                        <Tooltip formatter={(v: any, name: any) => [`${v.toLocaleString()} ${t.wan}`, name]} labelFormatter={(l: any) => `${l} ${t.yearsOld}`} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                        <Legend wrapperStyle={{ fontSize: 11 }} />
                        <ReferenceLine y={targetWan} stroke="#dc2626" strokeDasharray="4 4" label={{ value: t.targetLine.replace('{n}', targetWan.toLocaleString()), position: 'insideTopRight', fontSize: 10, fill: '#dc2626' }} />
                        <Area type="monotone" dataKey="MPF" stackId="1" stroke="#10b981" fill="url(#g1)" />
                        <Area type="monotone" dataKey="Cash" stackId="1" stroke="#3b82f6" fill="url(#g2)" name={t.barCash} />
                        <Area type="monotone" dataKey="Plan" stackId="1" stroke="#f59e0b" fill="url(#g3)" name={lang === 'zh' ? '新儲蓄' : '新储蓄'} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-3 bg-green-50 rounded-lg p-3 text-xs text-slate-700 leading-relaxed">
                    {t.growthTip}
                  </div>
                </div>

                {/* 🆕 缺口 + 越早起步 兩欄 */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* 缺口 */}
                  <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                      <span className="text-sm font-medium text-amber-900">{t.gapTitle}</span>
                    </div>
                    <div className="text-3xl font-bold text-amber-700 mb-1">
                      {result.gap > 0
                        ? <AnimatedNumber value={result.gap} formatter={formatWanFromValue} />
                        : '$0 🎉'}
                    </div>
                    <p className="text-xs text-slate-600">
                      {result.gap > 0 ? t.gapDesc : t.gapZero}
                    </p>
                  </div>

                  {/* 越早起步 */}
                  {result.gap > 0 && delay1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 rounded-2xl p-5"
                    >
                      <h3 className="font-bold text-orange-900 mb-2 flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        {t.urgencyTitle}
                      </h3>
                      <p className="text-sm text-slate-700 mb-3">
                        {t.urgencyDesc}
                      </p>
                      <div className="bg-white rounded-xl p-3 mb-2 flex items-end justify-between">
                        <div className="text-xs text-slate-500">+1 {lang === 'zh' ? '年' : '年'}</div>
                        <div className="text-2xl font-bold text-orange-600">
                          +{formatMoney(Math.max(0, delay1.monthlySaving - result.monthlySaving))}
                        </div>
                      </div>
                      {delay5 && (
                        <p className="text-xs text-red-700 font-medium">
                          {t.urgencyExtra.replace('{amt}', formatMoney(Math.max(0, delay5.monthlySaving - result.monthlySaving)))}
                        </p>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* 解決方案（全闊） */}
                {result.gap > 0 && (
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-900" />
                    <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/20 rounded-full blur-3xl orb-1" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-400/20 rounded-full blur-3xl orb-2" />
                    <div className="absolute inset-0 opacity-30 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />

                    <div className="relative p-6 md:p-8 text-white">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400/20 to-yellow-400/20 backdrop-blur-sm px-3 py-1 rounded-full border border-amber-300/30 mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span className="text-xs font-medium text-amber-100 tracking-wider">{t.solutionLabel}</span>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                          <Wallet className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-base md:text-lg font-bold text-white">{t.solutionTitle}</h3>
                      </div>

                      <p className="text-sm md:text-base text-purple-100/90 mb-2 leading-relaxed">{t.solutionLead}</p>

                      <div className="text-5xl md:text-6xl font-bold mb-1 shimmer-text drop-shadow-lg">
                        <AnimatedNumber value={result.monthlySaving} formatter={(v: number) => formatMoney(v)} />
                      </div>

                      <p className="text-sm md:text-base text-purple-100/90 mb-5 leading-relaxed">
                        {t.solutionMid.replace('{r}', planReturn)}
                        <br />
                        {t.solutionTail.replace('{y}', result.savingYears)}
                        {result.n > result.savingYears && t.solutionTailExt.replace('{age}', retireAge)}
                        {t.solutionEnd}
                      </p>

                      <div className="grid md:grid-cols-2 gap-2 mb-5">
                        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 flex gap-2.5">
                          <Shield className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-purple-50/95 leading-relaxed">{t.solutionTip}</p>
                        </div>
                        <div className="bg-gradient-to-r from-amber-400/15 to-yellow-400/15 backdrop-blur-md rounded-xl p-3 border border-amber-300/30 flex gap-2.5">
                          <Award className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-amber-50 leading-relaxed font-medium">{t.qdapTip}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-2 no-print">
                        <a
                          href={buildWaUrl(false)}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-900 font-bold py-3.5 rounded-xl shadow-lg shadow-amber-500/30 transition-all active:scale-95"
                        >
                          <MessageCircle className="w-5 h-5" />
                          {t.waBtn}
                        </a>
                        <a
                          href="tel:+85292259485"
                          className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-bold py-3.5 rounded-xl border border-white/25 transition-all active:scale-95"
                        >
                          <Phone className="w-5 h-5" />
                          {t.callBtn}
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* 🆕 Lead form + 信任之選 兩欄 */}
                <div className="grid md:grid-cols-2 gap-4">
                  {result.gap > 0 && !leadDone && (
                    <div className="bg-white border-2 border-green-200 rounded-2xl p-5 shadow-md no-print">
                      <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-yellow-500" />
                        {t.leadTitle}
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">{t.leadDesc}</p>
                      <form onSubmit={handleLeadSubmit} className="space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-600 mb-1">{t.leadName}</label>
                          <input
                            type="text"
                            value={leadName}
                            onChange={(e) => setLeadName(e.target.value)}
                            placeholder={t.leadNamePh}
                            required
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-600 mb-1">{t.leadPhone}</label>
                          <input
                            type="tel"
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            placeholder={t.leadPhonePh}
                            required
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl active:scale-95 transition-all">
                          {t.leadSubmit}
                        </button>
                      </form>
                    </div>
                  )}

                  {/* 信任之選 */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-500" />
                      {t.trustTitle}
                    </h3>
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <TrustBadge icon={<Users className="w-5 h-5" />} num={t.trust1} desc={t.trust1d} color="bg-blue-50 text-blue-700" />
                      <TrustBadge icon={<Award className="w-5 h-5" />} num={t.trust2} desc={t.trust2d} color="bg-yellow-50 text-yellow-700" />
                      <TrustBadge icon={<Shield className="w-5 h-5" />} num={t.trust3} desc={t.trust3d} color="bg-green-50 text-green-700" />
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                        <span className="text-xs text-slate-500 ml-2">{t.testimonialTitle}</span>
                      </div>
                      <div className="relative h-20">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={testimonialIdx}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0"
                          >
                            <p className="text-sm text-slate-700 italic leading-relaxed">
                              {testimonials[testimonialIdx].text}
                            </p>
                            <p className="text-xs text-slate-500 mt-1 font-medium">
                              {testimonials[testimonialIdx].name}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                      <div className="flex justify-center gap-1 mt-2">
                        {testimonials.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setTestimonialIdx(i)}
                            className={`w-1.5 h-1.5 rounded-full transition ${i === testimonialIdx ? 'bg-green-600 w-4' : 'bg-slate-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lead done */}
                <AnimatePresence>
                  {leadDone && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-5 text-white text-center no-print"
                    >
                      <CheckCircle2 className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-bold">{t.leadDone}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Disclaimer */}
                <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-500 leading-relaxed">
                  <p className="font-medium text-slate-700 mb-1">{t.disclaimerTitle}</p>
                  <p>{t.disclaimer}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========== Footer ========== */}
        <div className="bg-slate-900 text-white p-5 md:p-6 text-center text-xs md:text-sm">
          <p className="font-bold mb-1 text-base md:text-lg">{t.footerName}</p>
          <p className="opacity-80">{t.footerTitle}</p>
          <p className="opacity-60 mt-1">{t.footerLicense}</p>
          <p className="opacity-80 mt-1">{t.footerPhone}</p>
          <p className="opacity-50 mt-3">{t.footerCopy}</p>
        </div>
      </div>
    </div>
  );
}

// ============ 子組件 ============
function InputField({ label, value, onChange, prefix, suffix, hint, step = '1' }: any) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 pointer-events-none">{prefix}</span>}
        <input
          type="number" inputMode="decimal" step={step} value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          onFocus={(e) => e.target.select()}
          className={`w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-500 ${prefix ? 'pl-10' : 'pl-3'} ${suffix ? 'pr-10' : 'pr-3'}`}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 pointer-events-none">{suffix}</span>}
      </div>
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function SliderField({ label, value, onChange, min, max, step = 1, suffix = '', prefix = '', displayValue }: any) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-2 gap-2">
        <label className="text-xs font-medium text-slate-600 flex-1 leading-snug">{label}</label>
        <span className="text-base font-bold text-green-700 whitespace-nowrap">
          {prefix}{displayValue ?? value}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>{prefix}{min.toLocaleString()}{suffix}</span>
        <span>{prefix}{max.toLocaleString()}{suffix}</span>
      </div>
    </div>
  );
}

function Stat({ label, value, color }: any) {
  return (
    <div className="bg-slate-50 rounded-lg p-2">
      <div className="text-slate-500">{label}</div>
      <div className={`font-bold text-sm ${color}`}>{value}</div>
    </div>
  );
}

function TrustBadge({ icon, num, desc, color }: any) {
  return (
    <div className={`${color} rounded-xl p-3 text-center`}>
      <div className="flex justify-center mb-1">{icon}</div>
      <div className="font-bold text-base">{num}</div>
      <div className="text-[10px] leading-tight">{desc}</div>
    </div>
  );
}