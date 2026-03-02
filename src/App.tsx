import { Compass, Shield, TrendingUp, Cpu, Database, ShieldCheck, User, ShieldEllipsis, ArrowRight, MessageCircle, Send, Mail, Lock, CheckCircle2, ArrowLeft, ChevronDown, MapPin, Upload, FileText, Info, Bot, Plus, Minus, Trash2, Settings2, Sparkles, HelpCircle, MoreVertical, Share2, Download, Headset, ClipboardCheck, Star, Zap, Activity, Wallet, Banknote, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [view, setView] = useState<'home' | 'login' | 'register' | 'create-project' | 'project-detail' | 'add-subsystem' | 'recognition-results' | 'ai-solutions' | 'solution-detail' | 'device-detail' | 'applied-solution' | 'device-replacement'>('home');
  const [selectedDevice, setSelectedDevice] = useState<any>(null);
  const [selectedAlternative, setSelectedAlternative] = useState<any>(null);
  const [activeSolutionTab, setActiveSolutionTab] = useState<'economic' | 'standard' | 'professional'>('standard');
  const [appliedSolution, setAppliedSolution] = useState<any>(null);
  const [isQuoted, setIsQuoted] = useState(false);

  const mockAlternatives = [
    { 
      name: '400万全彩枪机', 
      model: 'DH-IPC-HFW2433M-LED', 
      price: '¥ 720', 
      brand: '大华', 
      specs: ['400万像素', '全彩夜视', 'H.265', 'IP67'], 
      desc: '大华高性价比全彩系列，夜视效果出众，价格更具竞争力。',
      analysis: {
        price: '降低 15%',
        performance: '持平',
        reliability: '略低 (98%)',
        advantage: '极高性价比'
      }
    },
    { 
      name: '400万极光级枪机', 
      model: 'HUAWEI-C2140-I', 
      price: '¥ 1,150', 
      brand: '华为', 
      specs: ['400万像素', '极光级低照度', 'AI算力 2T', 'H.265'], 
      desc: '华为软件定义摄像机，内置强劲AI算力，支持多种智能算法。',
      analysis: {
        price: '提升 35%',
        performance: '大幅提升',
        reliability: '极高 (99.9%)',
        advantage: 'AI 边缘计算'
      }
    }
  ];

  const solutionData = {
    economic: {
      title: "经济型架构方案",
      desc: "成本优先，满足基础监控与存储需求。",
      price: "¥4.2万",
      metrics: [
        { label: "总成本", value: "¥6.8万 / 年", icon: <Banknote className="w-4 h-4" /> },
        { label: "存储容量", value: "10TB HDD", icon: <Database className="w-4 h-4" /> },
        { label: "可靠性评分", value: "95% SLA", icon: <ShieldCheck className="w-4 h-4" />, stars: 3 },
        { label: "5年总拥有成本 (TCO)", value: "¥21.0万 (预估)", icon: <Wallet className="w-4 h-4" /> },
        { label: "风险等级", value: "中风险", icon: <Shield className="w-4 h-4" />, risk: 'medium' },
      ],
      params: [
        { label: "部署周期", value: "4 周" },
        { label: "运维模式", value: "半自动化" },
        { label: "技术支持", value: "5x8 响应" },
        { label: "合规认证", value: "等保二级" },
        { label: "扩展能力", value: "手动扩容" },
        { label: "网络延迟", value: "< 150ms" },
      ],
      advantages: [
        { title: "极速部署", desc: "标准化组件，快速上线。" },
        { title: "成本可控", desc: "按需付费，无隐性开支。" }
      ],
      devices: [
        { name: '200万高清枪机', model: 'DS-2CD1T23WD-I3', count: 24, price: '¥ 450', brand: '海康威视', specs: ['200万像素', '基础红外', 'H.265', 'IP66'], desc: '经济实惠的高清监控摄像头，满足基础安防需求。' },
        { name: '16路硬盘录像机', model: 'DS-7816N-F1', count: 1, price: '¥ 1,200', brand: '海康威视', specs: ['16路接入', '1盘位', '1080P输出'], desc: '紧凑型录像机，适合小型监控场景。' },
        { name: '监控专用硬盘 4TB', model: 'ST4000VX007', count: 2, price: '¥ 680', brand: '希捷', specs: ['4TB容量', '监控级', '5900转'], desc: '稳定可靠的监控存储硬盘。' },
      ]
    },
    standard: {
      title: "标准型架构方案",
      desc: "兼顾性能与成本，适合快速扩展的团队。",
      price: "¥8.5万",
      metrics: [
        { label: "总成本", value: "¥14.4万 / 年", icon: <Banknote className="w-4 h-4" /> },
        { label: "存储容量", value: "50TB NVMe", icon: <Database className="w-4 h-4" /> },
        { label: "可靠性评分", value: "99.9% SLA", icon: <ShieldCheck className="w-4 h-4" />, stars: 4.5 },
        { label: "5年总拥有成本 (TCO)", value: "¥72.0万 (预估)", icon: <Wallet className="w-4 h-4" /> },
        { label: "风险等级", value: "低风险", icon: <Shield className="w-4 h-4" />, risk: 'low' },
      ],
      params: [
        { label: "部署周期", value: "2 周" },
        { label: "运维模式", value: "全自动化" },
        { label: "技术支持", value: "7x24 优先响应" },
        { label: "合规认证", value: "等保三级 / SOC2" },
        { label: "扩展能力", value: "弹性伸缩" },
        { label: "网络延迟", value: "< 50ms" },
      ],
      advantages: [
        { title: "无缝集成", desc: "开箱即用，完美兼容现有的云端基础设施。" },
        { title: "专属技术顾问", desc: "配备共享解决方案架构师，提供月度架构评审。" }
      ],
      devices: [
        { name: '400万星光级枪机', model: 'DS-2CD3T46WD-I3', count: 32, price: '¥ 850', brand: '海康威视', specs: ['400万像素', '星光级低照度', 'H.265编码', 'IP67防水'], desc: '采用高性能传感器，图像清晰度高，支持智能红外，夜视距离长达50米。' },
        { name: '32路网络硬盘录像机', model: 'DS-7932N-I4', count: 1, price: '¥ 2,800', brand: '海康威视', specs: ['32路接入', '4盘位', '4K输出', '双网口'], desc: '支持多路高清视频接入，具备强大的解码能力和存储稳定性。' },
        { name: '企业级监控硬盘 8TB', model: 'ST8000VX004', count: 4, price: '¥ 1,450', brand: '希捷', specs: ['8TB容量', 'RV传感器', '24/7全天候', '3年质保'], desc: '专为视频监控设计，支持高并发读写，确保数据存储安全。' },
        { name: '千兆PoE交换机 24口', model: 'TL-SF1024P', count: 2, price: '¥ 1,200', brand: 'TP-LINK', specs: ['24口千兆', 'PoE+供电', '250W总功率', '即插即用'], desc: '提供高速稳定的网络传输，支持远距离PoE供电。' },
      ]
    },
    professional: {
      title: "专业型架构方案",
      desc: "极致性能与安全，支撑核心业务高可用。",
      price: "¥15.8万",
      metrics: [
        { label: "总成本", value: "¥28.2万 / 年", icon: <Banknote className="w-4 h-4" /> },
        { label: "存储容量", value: "200TB All-Flash", icon: <Database className="w-4 h-4" /> },
        { label: "可靠性评分", value: "99.99% SLA", icon: <ShieldCheck className="w-4 h-4" />, stars: 5 },
        { label: "5年总拥有成本 (TCO)", value: "¥141.0万 (预估)", icon: <Wallet className="w-4 h-4" /> },
        { label: "风险等级", value: "极低风险", icon: <Shield className="w-4 h-4" />, risk: 'very-low' },
      ],
      params: [
        { label: "部署周期", value: "1 周" },
        { label: "运维模式", value: "智能运维" },
        { label: "技术支持", value: "1对1 专属支持" },
        { label: "合规认证", value: "金融级合规" },
        { label: "扩展能力", value: "秒级扩容" },
        { label: "网络延迟", value: "< 10ms" },
      ],
      advantages: [
        { title: "极致安全", desc: "多重加密，全方位安全防护。" },
        { title: "全球加速", desc: "全球节点覆盖，极速访问体验。" }
      ],
      devices: [
        { name: '800万全彩AI球机', model: 'DS-2DE7A812MCW-EB', count: 12, price: '¥ 4,500', brand: '海康威视', specs: ['800万像素', '全彩夜视', '32倍变焦', '深度学习'], desc: '顶配AI球机，支持远距离目标识别与自动追踪。' },
        { name: 'AI视频分析服务器', model: 'DS-96128N-I24', count: 1, price: '¥ 45,000', brand: '海康威视', specs: ['128路接入', '24盘位', 'GPU加速', '人脸识别'], desc: '高性能AI服务器，提供强大的视频结构化分析能力。' },
        { name: '企业级全闪存硬盘 15TB', model: 'SSD-15TB-ENT', count: 8, price: '¥ 8,500', brand: '定制', specs: ['15TB SSD', '高IOPS', '企业级寿命'], desc: '全闪存配置，极速读写响应。' },
      ]
    }
  };

  const currentSolution = solutionData[activeSolutionTab];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white"
          >
            {/* Navigation */}
            <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Compass className="w-6 h-6 text-indigo-700" />
                </div>
                <span className="text-xl font-bold tracking-tight">京智</span>
              </div>
              <button 
                onClick={() => setView('login')}
                className="text-slate-500 font-medium hover:text-slate-800 transition-colors"
              >
                登录
              </button>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-12 pb-20 px-6 bg-slate-50 overflow-hidden">
              <div className="absolute inset-0 bg-dot-grid opacity-50"></div>
              
              <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
                {/* Central Graphic */}
                <div className="relative mb-12">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-64 h-64 rounded-full bg-gradient-to-b from-slate-200 to-slate-100 flex items-center justify-center shadow-inner"
                  >
                    <div className="w-48 h-48 rounded-full bg-indigo-900 flex items-center justify-center shadow-2xl">
                      <div className="relative">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 flex items-center justify-center">
                             <svg viewBox="0 0 24 24" className="w-12 h-12 text-indigo-900" fill="currentColor">
                               <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2zm0 4h2v6h-2z" />
                             </svg>
                          </div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-indigo-900 rounded-full border-4 border-indigo-900 flex items-center justify-center">
                          <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-indigo-900 rounded-sm transform rotate-45"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Icons */}
                  <motion.div 
                    initial={{ x: -20, y: 20, opacity: 0 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-10 -left-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-slate-100"
                  >
                    <Shield className="w-6 h-6 text-indigo-900" />
                  </motion.div>
                  <motion.div 
                    initial={{ x: 20, y: -20, opacity: 0 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="absolute top-4 -right-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-slate-100"
                  >
                    <TrendingUp className="w-6 h-6 text-indigo-900" />
                  </motion.div>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full mb-8">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  <span className="text-sm font-medium text-indigo-900">企业级 SaaS 解决方案</span>
                </div>

                {/* Titles */}
                <h2 className="text-3xl font-bold mb-2">京智</h2>
                <h1 className="text-5xl font-extrabold text-indigo-900 mb-8 tracking-tight">
                  智能化决策平台
                </h1>

                {/* Description */}
                <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mb-12">
                  引领智能化工程决策新时代。基于深度学习的工程方案设计与决策平台，为您提供精准的风险评估与最优路径规划。
                </p>

                {/* Buttons */}
                <div className="flex flex-col w-full max-w-sm gap-4">
                  <button 
                    onClick={() => setView('login')}
                    className="w-full py-4 bg-indigo-900 text-white font-bold rounded-3xl shadow-xl shadow-indigo-900/20 hover:bg-indigo-800 transition-all active:scale-95"
                  >
                    开始体验
                  </button>
                  <button className="w-full py-4 bg-transparent border-2 border-indigo-900 text-indigo-900 font-bold rounded-3xl hover:bg-indigo-50 transition-all active:scale-95">
                    了解更多
                  </button>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6 bg-white rounded-t-[3rem] -mt-10 relative z-20 shadow-2xl">
              <div className="max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-center mb-16">核心优势</h3>
                
                <div className="grid grid-cols-3 gap-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                      <Cpu className="w-8 h-8 text-indigo-900" />
                    </div>
                    <h4 className="font-bold mb-1">AI 算法</h4>
                    <p className="text-sm text-slate-400">自适应模型</p>
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                      <Database className="w-8 h-8 text-indigo-900" />
                    </div>
                    <h4 className="font-bold mb-1">海量库</h4>
                    <p className="text-sm text-slate-400">亿级数据沉淀</p>
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                      <ShieldCheck className="w-8 h-8 text-indigo-900" />
                    </div>
                    <h4 className="font-bold mb-1">风险控制</h4>
                    <p className="text-sm text-slate-400">全流程合规</p>
                  </div>
                </div>

                <div className="mt-20 pt-12 border-t border-slate-100 text-center">
                  <p className="text-xs font-bold text-slate-300 tracking-[0.2em] mb-8 uppercase">
                    Trusted by Industry Leaders
                  </p>
                  <div className="flex justify-center gap-8">
                    <div className="w-24 h-8 bg-slate-100 rounded-md"></div>
                    <div className="w-24 h-8 bg-slate-100 rounded-md"></div>
                    <div className="w-24 h-8 bg-slate-100 rounded-md"></div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {view === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-white flex flex-col font-sans relative overflow-hidden"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full -mr-48 -mt-48 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-50 rounded-full -ml-48 -mb-48 blur-3xl opacity-50"></div>

            {/* Header / Back Button */}
            <header className="px-6 py-8 flex items-center justify-between relative z-10">
              <button 
                onClick={() => setView('home')}
                className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-900 rounded-lg flex items-center justify-center">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tight">京智</span>
              </div>
              <div className="w-12"></div>
            </header>

            <div className="flex-1 flex flex-col px-8 pt-4 pb-12 relative z-10 max-w-lg mx-auto w-full">
              {/* Hero Text */}
              <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 leading-tight mb-4">
                  欢迎回来 <br />
                  <span className="text-indigo-900">智能化决策</span>
                </h1>
                <p className="text-slate-400 font-bold text-sm">请输入您的账号信息以继续访问平台</p>
              </div>

              {/* Tabs */}
              <div className="flex p-1.5 bg-slate-100 rounded-2xl mb-8">
                <button className="flex-1 py-3 bg-white text-indigo-900 font-black rounded-xl shadow-sm text-xs uppercase tracking-widest">
                  验证码登录
                </button>
                <button className="flex-1 py-3 text-slate-400 font-bold text-xs uppercase tracking-widest">
                  密码登录
                </button>
              </div>

              {/* Form */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">手机号 / 邮箱</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-indigo-900">
                      <User className="w-5 h-5 text-slate-300" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="请输入手机号或邮箱" 
                      className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] py-5 pl-14 pr-6 text-slate-900 font-bold placeholder:text-slate-300 focus:bg-white focus:border-indigo-900/10 focus:ring-4 focus:ring-indigo-900/5 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">验证码</label>
                  <div className="flex gap-3">
                    <div className="relative flex-1 group">
                      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-indigo-900">
                        <ShieldEllipsis className="w-5 h-5 text-slate-300" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="请输入验证码" 
                        className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] py-5 pl-14 pr-6 text-slate-900 font-bold placeholder:text-slate-300 focus:bg-white focus:border-indigo-900/10 focus:ring-4 focus:ring-indigo-900/5 transition-all outline-none"
                      />
                    </div>
                    <button className="px-6 bg-white border-2 border-slate-100 rounded-[1.5rem] text-indigo-900 text-xs font-black hover:bg-slate-50 transition-all whitespace-nowrap active:scale-95">
                      获取验证码
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => setView('project-detail')}
                    className="w-full py-5 bg-indigo-900 text-white font-black rounded-[1.5rem] shadow-2xl shadow-indigo-900/20 hover:bg-indigo-800 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    立即登录 <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-10 flex items-center justify-between px-2">
                <button 
                  onClick={() => setView('register')}
                  className="text-xs font-black text-indigo-900 flex items-center gap-1"
                >
                  没有账号？立即注册
                </button>
                <button className="text-xs font-bold text-slate-400">忘记密码</button>
              </div>

              {/* Third Party */}
              <div className="mt-auto pt-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-slate-100"></div>
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">企业级账号登录</span>
                  <div className="h-px flex-1 bg-slate-100"></div>
                </div>
                <div className="flex justify-center gap-10">
                  <button className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 transition-all group">
                    <MessageCircle className="w-7 h-7 text-slate-300 group-hover:text-emerald-600" />
                  </button>
                  <button className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-all group">
                    <Send className="w-7 h-7 text-slate-300 group-hover:text-blue-600" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'register' && (
          <motion.div
            key="register"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-white flex flex-col font-sans relative overflow-hidden"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-50 rounded-full -ml-48 -mt-48 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-50 rounded-full -mr-48 -mb-48 blur-3xl opacity-50"></div>

            {/* Header / Back Button */}
            <header className="px-6 py-8 flex items-center justify-between relative z-10">
              <button 
                onClick={() => setView('home')}
                className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tight">京智</span>
              </div>
              <div className="w-12"></div>
            </header>

            <div className="flex-1 flex flex-col px-8 pt-4 pb-12 relative z-10 max-w-lg mx-auto w-full">
              {/* Hero Text */}
              <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 leading-tight mb-4">
                  开启您的 <br />
                  <span className="text-emerald-600">智能决策之旅</span>
                </h1>
                <p className="text-slate-400 font-bold text-sm">填写以下信息，快速创建您的企业账号</p>
              </div>

              {/* Form */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">手机号 / 邮箱</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-emerald-600">
                      <Mail className="w-5 h-5 text-slate-300" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="请输入手机号或邮箱" 
                      className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] py-5 pl-14 pr-6 text-slate-900 font-bold placeholder:text-slate-300 focus:bg-white focus:border-emerald-600/10 focus:ring-4 focus:ring-emerald-600/5 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">验证码</label>
                  <div className="flex gap-3">
                    <div className="relative flex-1 group">
                      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-emerald-600">
                        <ShieldEllipsis className="w-5 h-5 text-slate-300" />
                      </div>
                      <input 
                        type="text" 
                        placeholder="请输入验证码" 
                        className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] py-5 pl-14 pr-6 text-slate-900 font-bold placeholder:text-slate-300 focus:bg-white focus:border-emerald-600/10 focus:ring-4 focus:ring-emerald-600/5 transition-all outline-none"
                      />
                    </div>
                    <button className="px-6 bg-white border-2 border-slate-100 rounded-[1.5rem] text-emerald-600 text-xs font-black hover:bg-slate-50 transition-all whitespace-nowrap active:scale-95">
                      获取验证码
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">设置密码</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none transition-colors group-focus-within:text-emerald-600">
                      <Lock className="w-5 h-5 text-slate-300" />
                    </div>
                    <input 
                      type="password" 
                      placeholder="请设置 6-16 位登录密码" 
                      className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] py-5 pl-14 pr-6 text-slate-900 font-bold placeholder:text-slate-300 focus:bg-white focus:border-emerald-600/10 focus:ring-4 focus:ring-emerald-600/5 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => setView('create-project')}
                    className="w-full py-5 bg-emerald-600 text-white font-black rounded-[1.5rem] shadow-2xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    立即注册 <CheckCircle2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Terms */}
              <p className="mt-8 text-center text-[10px] text-slate-400 font-bold leading-relaxed px-4">
                注册即表示您已阅读并同意 <br />
                <span className="text-indigo-900">《服务协议》</span> 与 <span className="text-indigo-900">《隐私政策》</span>
              </p>

              {/* Footer Links */}
              <div className="mt-10 flex items-center justify-center">
                <button 
                  onClick={() => setView('login')}
                  className="text-xs font-black text-emerald-600 flex items-center gap-1"
                >
                  已有账号？立即登录
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'create-project' && (
          <motion.div
            key="create-project"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-white flex flex-col"
          >
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 border-b border-slate-50">
              <button 
                onClick={() => setView('register')}
                className="w-10 h-10 flex items-center justify-center hover:bg-slate-50 rounded-full transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-lg font-bold text-slate-900">新建项目</h1>
              <div className="w-10"></div> {/* Spacer */}
            </header>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              {/* Project Name */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-900">项目名称</label>
                <input 
                  type="text" 
                  placeholder="例如：总部大楼智能化改造" 
                  className="w-full bg-white border border-slate-100 rounded-3xl py-5 px-6 text-slate-900 placeholder:text-slate-200 focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none"
                />
              </div>

              {/* Project Type */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-900">项目类型</label>
                <div className="relative">
                  <select className="w-full bg-white border border-slate-100 rounded-3xl py-5 px-6 text-slate-900 appearance-none focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none">
                    <option value="" disabled selected>请选择项目类型</option>
                    <option value="1">办公建筑</option>
                    <option value="2">商业综合体</option>
                    <option value="3">工业厂房</option>
                  </select>
                  <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none">
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  </div>
                </div>
              </div>

              {/* Area and Floors */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-900">建筑面积 (m²)</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    className="w-full bg-white border border-slate-100 rounded-3xl py-5 px-6 text-slate-900 placeholder:text-slate-200 focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-900">楼层数</label>
                  <input 
                    type="number" 
                    placeholder="0" 
                    className="w-full bg-white border border-slate-100 rounded-3xl py-5 px-6 text-slate-900 placeholder:text-slate-200 focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-900">地理位置</label>
                <div className="flex border border-slate-100 rounded-3xl overflow-hidden">
                  <input 
                    type="text" 
                    placeholder="城市、区域" 
                    className="flex-1 bg-white py-5 px-6 text-slate-900 placeholder:text-slate-200 focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none"
                  />
                  <button className="w-16 flex items-center justify-center border-l border-slate-50 bg-white hover:bg-slate-50 transition-colors">
                    <MapPin className="w-6 h-6 text-slate-300" />
                  </button>
                </div>
              </div>

              {/* Budget Level */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-900">预算等级</label>
                <div className="bg-slate-50/50 p-1.5 rounded-2xl flex gap-1">
                  <button className="flex-1 py-3 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors">低</button>
                  <button className="flex-1 py-3 text-sm font-bold text-indigo-900 bg-white rounded-xl shadow-sm">中</button>
                  <button className="flex-1 py-3 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors">高</button>
                </div>
                <p className="text-xs text-slate-300 mt-2">
                  预估范围：根据系统配置不同，约 50万 - 200万人民币。
                </p>
              </div>
            </div>

            {/* Footer Button */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-50 z-30">
              <button 
                onClick={() => setView('project-detail')}
                className="w-full py-4 bg-indigo-900 text-white font-bold rounded-3xl shadow-xl shadow-indigo-900/20 hover:bg-indigo-800 transition-all active:scale-95"
              >
                创建项目
              </button>
            </div>
          </motion.div>
        )}

        {view === 'project-detail' && (
          <motion.div
            key="project-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
              <button onClick={() => setView('create-project')}>
                <ArrowLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-lg font-bold text-slate-900">智慧大厦弱电工程</h1>
              <button>
                <ShieldEllipsis className="w-6 h-6 text-slate-900 rotate-90" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-32">
              {/* Sub-system Overview */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-slate-900">子系统概览</h2>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">进行中</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-2">
                      <Cpu className="w-6 h-6 text-indigo-600" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">12</span>
                    <span className="text-[10px] text-slate-400 mt-1">总系统</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center mb-2">
                      <ShieldEllipsis className="w-6 h-6 text-amber-600" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">4</span>
                    <span className="text-[10px] text-slate-400 mt-1">进行中</span>
                  </div>
                  <div className="bg-white p-4 rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mb-2">
                      <ShieldCheck className="w-6 h-6 text-emerald-600" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">8</span>
                    <span className="text-[10px] text-slate-400 mt-1">已完成</span>
                  </div>
                </div>
              </div>

              {/* Sub-system List */}
              <div className="mt-10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900">子系统列表</h2>
                  <button className="flex items-center gap-1 text-indigo-600 text-sm font-bold">
                    管理 <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                {/* Add Button */}
                <button 
                  onClick={() => setView('add-subsystem')}
                  className="w-full py-6 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-400 hover:bg-slate-100 transition-all mb-6"
                >
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 rotate-[-90deg] text-slate-400" />
                  </div>
                  <span className="font-bold">添加子系统</span>
                </button>

                {/* List Items */}
                <div className="space-y-4">
                  {/* Video Monitoring */}
                  <div 
                    onClick={() => {
                      if (appliedSolution) {
                        setView('applied-solution');
                      } else {
                        setView('recognition-results');
                      }
                    }}
                    className={`bg-white p-5 rounded-2xl border ${appliedSolution ? 'border-emerald-100' : 'border-slate-100'} shadow-sm relative overflow-hidden cursor-pointer hover:border-indigo-900 transition-all group`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${appliedSolution ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'} rounded-xl flex items-center justify-center group-hover:bg-indigo-900 group-hover:text-white transition-all`}>
                          <Cpu className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-900">视频监控系统</h3>
                          <p className="text-xs text-slate-400 mt-1">{appliedSolution ? '已应用 AI 推荐方案' : '更新于 2小时前'}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 ${appliedSolution ? 'bg-emerald-50 text-emerald-600' : 'bg-emerald-50 text-emerald-600'} text-[10px] font-bold rounded-lg`}>
                        {appliedSolution ? '已应用' : '已完成'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                            {i === 3 ? '+2' : ''}
                          </div>
                        ))}
                      </div>
                      <button className="text-slate-400 text-xs flex items-center gap-1 group-hover:text-indigo-900 transition-colors">
                        {appliedSolution ? '查看方案' : '查看详情'} <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Access Control */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                          <Lock className="w-6 h-6 text-amber-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-900">门禁一卡通系统</h3>
                          <p className="text-xs text-slate-400 mt-1">正在分析图纸...</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-lg flex items-center gap-1">
                        <div className="w-1 h-1 bg-amber-500 rounded-full animate-pulse"></div> 识别中
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '60%' }}
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-300"
                      />
                    </div>
                  </div>

                  {/* Integrated Wiring */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                          <Database className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-900">综合布线系统</h3>
                          <p className="text-xs text-slate-400 mt-1">需补充点位图</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-lg">待上传</span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-xs text-slate-400">暂无附件</span>
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-xl hover:bg-indigo-100 transition-all">
                        上传图纸
                      </button>
                    </div>
                  </div>

                  {/* Parking Management */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden opacity-60">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                          <span className="text-xl font-black text-slate-400">P</span>
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-900">停车场管理系统</h3>
                          <p className="text-xs text-slate-400 mt-1">创建于 1天前</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-slate-100 text-slate-400 text-[10px] font-bold rounded-lg">草稿</span>
                    </div>
                    <div className="flex justify-end">
                      <button className="text-slate-400 text-xs flex items-center gap-1 hover:text-slate-600 transition-colors">
                        继续编辑 <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 px-8 py-4 flex items-center justify-between z-50">
              <button className="flex flex-col items-center gap-1 text-slate-400">
                <Compass className="w-6 h-6" />
                <span className="text-[10px] font-medium">首页</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-indigo-600">
                <Database className="w-6 h-6" />
                <span className="text-[10px] font-bold">项目</span>
              </button>
              <div className="relative -top-8">
                <button className="w-14 h-14 bg-indigo-900 rounded-full shadow-xl shadow-indigo-900/40 flex items-center justify-center text-white active:scale-90 transition-transform">
                  <ArrowRight className="w-8 h-8 rotate-[-90deg]" />
                </button>
              </div>
              <button className="flex flex-col items-center gap-1 text-slate-400">
                <MessageCircle className="w-6 h-6" />
                <span className="text-[10px] font-medium">消息</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-slate-400">
                <User className="w-6 h-6" />
                <span className="text-[10px] font-medium">我的</span>
              </button>
            </div>
          </motion.div>
        )}

        {view === 'add-subsystem' && (
          <motion.div
            key="add-subsystem"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="flex flex-col items-center px-6 py-4 sticky top-0 bg-slate-50/80 backdrop-blur-md z-50">
              <div className="w-full flex items-center justify-between">
                <button onClick={() => setView('project-detail')}>
                  <ArrowLeft className="w-6 h-6 text-indigo-900" />
                </button>
                <div className="text-center">
                  <h1 className="text-xl font-black text-indigo-900">图纸处理</h1>
                  <p className="text-xs text-slate-400 font-medium">视频监控系统</p>
                </div>
                <div className="w-6"></div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-40">
              {/* Info Box */}
              <div className="mt-6 bg-indigo-50/50 border border-indigo-100/50 rounded-2xl p-4 flex gap-3">
                <div className="w-6 h-6 bg-indigo-900 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <Info className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-indigo-900">操作提示</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    上传清晰的 CAD 或高清 PDF 图纸可提高 AI 识别准确率。支持自动识别摄像头点位与覆盖范围。
                  </p>
                </div>
              </div>

              {/* System Name Input */}
              <div className="mt-8 space-y-3">
                <label className="text-sm font-bold text-slate-900 ml-1">子系统名称</label>
                <input 
                  type="text" 
                  defaultValue="视频监控系统"
                  placeholder="请输入子系统名称" 
                  className="w-full bg-white border border-slate-100 rounded-2xl py-4 px-6 text-slate-900 placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-900/5 transition-all outline-none shadow-sm"
                />
              </div>

              {/* Upload Area */}
              <div className="mt-8">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-[2rem] blur opacity-5 group-hover:opacity-10 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-white border-2 border-dashed border-indigo-900/30 rounded-[2rem] p-10 flex flex-col items-center text-center transition-all hover:border-indigo-900/50">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                      <Upload className="w-8 h-8 text-indigo-900" />
                    </div>
                    <h3 className="text-xl font-black text-indigo-900 mb-2">点击或拖拽上传工程图纸</h3>
                    <p className="text-sm text-slate-400 mb-8">支持 .DWG, .DXF (CAD) / .PDF / .JPG</p>
                    
                    <button className="px-10 py-3.5 bg-indigo-900 text-white font-bold rounded-2xl shadow-lg shadow-indigo-900/20 hover:bg-indigo-800 transition-all active:scale-95">
                      浏览文件
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Files */}
              <div className="mt-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-indigo-900">最近文件</h2>
                  <button className="text-xs text-slate-400 font-medium">查看全部</button>
                </div>
                <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">地下室一层弱电平面图_v2.pdf</h4>
                      <p className="text-xs text-slate-400 mt-0.5">2.4 MB • 刚刚</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Panel */}
            <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-8 space-y-6 z-50">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-900 rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold text-indigo-900">识别进度</span>
                  </div>
                  <span className="text-sm font-black text-indigo-900">45%</span>
                </div>
                
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '45%' }}
                    className="h-full bg-indigo-900/40"
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">正在提取设备点位...</span>
                  <span className="text-slate-300">预计剩余 12s</span>
                </div>

                <div className="flex gap-1">
                  <div className="flex-1 h-1.5 bg-indigo-900 rounded-full"></div>
                  <div className="flex-1 h-1.5 bg-indigo-900/30 rounded-full"></div>
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full"></div>
                </div>
              </div>

              <button 
                onClick={() => setView('recognition-results')}
                className="w-full py-4 bg-indigo-900 text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-3 hover:bg-indigo-800 transition-all active:scale-95"
              >
                <Bot className="w-5 h-5" />
                开始智能识别
              </button>
            </div>
          </motion.div>
        )}

        {view === 'recognition-results' && (
          <motion.div
            key="recognition-results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
              <button onClick={() => setView('add-subsystem')}>
                <ArrowLeft className="w-6 h-6 text-indigo-900" />
              </button>
              <div className="text-center">
                <h1 className="text-lg font-black text-indigo-900">识别结果</h1>
                <p className="text-[10px] text-slate-400 font-medium">视频监控系统 • 自动提取</p>
              </div>
              <button className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full">
                <Settings2 className="w-5 h-5 text-slate-400" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 pb-40">
              {/* Summary Banner */}
              <div className="mt-6 bg-indigo-900 rounded-3xl p-6 text-white shadow-xl shadow-indigo-900/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <p className="text-indigo-200 text-xs font-medium mb-1">共识别设备</p>
                    <h2 className="text-4xl font-black">24 <span className="text-lg font-normal opacity-60">台</span></h2>
                  </div>
                  <div className="text-right">
                    <p className="text-indigo-200 text-xs font-medium mb-1">识别准确率</p>
                    <h2 className="text-2xl font-black text-emerald-400">98.2%</h2>
                  </div>
                </div>
              </div>

              {/* Device List */}
              <div className="mt-10 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-indigo-900">设备清单</h2>
                  <button className="flex items-center gap-1 text-indigo-600 text-sm font-bold">
                    <Plus className="w-4 h-4" /> 添加设备
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { name: '400W 枪式摄像机', count: 12, brand: '海康威视', type: 'DS-2CD2T45D' },
                    { name: '400W 半球摄像机', count: 8, brand: '大华', type: 'DH-IPC-HDBW' },
                    { name: '24口 POE 交换机', count: 2, brand: '华为', type: 'S5720-28P' },
                    { name: '16路 网络录像机', count: 2, brand: '海康威视', type: 'DS-7716N' },
                  ].map((device, idx) => (
                    <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
                            <Cpu className="w-6 h-6 text-indigo-600" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900">{device.name}</h3>
                            <p className="text-[10px] text-slate-400 font-medium mt-0.5">{device.brand} • {device.type}</p>
                          </div>
                        </div>
                        <button className="text-slate-200 hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <span className="text-xs font-bold text-slate-400">数量</span>
                        <div className="flex items-center gap-4">
                          <button className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 active:scale-90 transition-all">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-black text-indigo-900 w-6 text-center">{device.count}</span>
                          <button className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-900 hover:bg-indigo-100 active:scale-90 transition-all">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50">
              <div className="flex gap-4">
                <button 
                  onClick={() => setView('add-subsystem')}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all active:scale-95"
                >
                  重新识别
                </button>
                <button 
                  onClick={() => setView('ai-solutions')}
                  className="flex-[2] py-4 bg-indigo-900 text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 hover:bg-indigo-800 transition-all active:scale-95"
                >
                  确认并生成方案 <CheckCircle2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'ai-solutions' && (
          <motion.div
            key="ai-solutions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="bg-white px-6 py-4 sticky top-0 z-50 border-b border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <button onClick={() => setView('recognition-results')}>
                  <ArrowLeft className="w-6 h-6 text-slate-900" />
                </button>
                <div className="text-center">
                  <h1 className="text-lg font-black text-slate-900">多方案深度对比</h1>
                  <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">COMPARISON</p>
                </div>
                <div className="w-6"></div>
              </div>
              
              {/* Tab Switcher */}
              <div className="bg-slate-100 p-1 rounded-2xl flex">
                <button 
                  onClick={() => setActiveSolutionTab('economic')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${activeSolutionTab === 'economic' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-400'}`}
                >
                  经济型
                </button>
                <button 
                  onClick={() => setActiveSolutionTab('standard')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${activeSolutionTab === 'standard' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-400'}`}
                >
                  标准型
                </button>
                <button 
                  onClick={() => setActiveSolutionTab('professional')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${activeSolutionTab === 'professional' ? 'bg-white text-indigo-900 shadow-sm' : 'text-slate-400'}`}
                >
                  专业型
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
              {/* Hero Card */}
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
                
                <div className="relative z-10">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg uppercase tracking-widest">
                    推荐方案
                  </span>
                  
                  <div className="mt-4">
                    <h2 className="text-2xl font-black text-slate-900">{currentSolution.title}</h2>
                    <p className="text-sm font-bold text-slate-400 mt-1">{currentSolution.desc}</p>
                  </div>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-slate-900">{currentSolution.price}</span>
                    <span className="text-xs font-bold text-slate-400">/年 (预估)</span>
                  </div>

                  {/* Metrics List */}
                  <div className="mt-8 space-y-3">
                    {currentSolution.metrics.map((metric, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-900 shadow-sm">
                            {metric.icon}
                          </div>
                          <span className="text-xs font-bold text-slate-400">{metric.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {metric.stars && (
                            <div className="flex gap-0.5 mr-2">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star 
                                  key={s} 
                                  className={`w-3 h-3 ${s <= metric.stars ? 'text-amber-400 fill-amber-400' : s - 0.5 <= metric.stars ? 'text-amber-400 fill-amber-400 opacity-50' : 'text-slate-200'}`} 
                                />
                              ))}
                            </div>
                          )}
                          {metric.risk && (
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              metric.risk === 'low' || metric.risk === 'very-low' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {metric.value}
                            </span>
                          )}
                          {!metric.risk && <span className="text-sm font-black text-slate-900">{metric.value}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detailed Parameters */}
              <section>
                <h3 className="text-lg font-black text-slate-900 mb-4">详细参数解析</h3>
                <div className="grid grid-cols-2 gap-px bg-slate-100 border border-slate-100 rounded-3xl overflow-hidden">
                  {currentSolution.params.map((param, idx) => (
                    <div key={idx} className="bg-white p-6">
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">{param.label}</p>
                      <p className="text-sm font-black text-slate-900">{param.value}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Core Advantages */}
              <section>
                <h3 className="text-lg font-black text-slate-900 mb-4">核心优势</h3>
                <div className="space-y-4">
                  {currentSolution.advantages.map((adv, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900">{adv.title}</h4>
                        <p className="text-xs font-bold text-slate-400 mt-1 leading-relaxed">{adv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Device & Material List */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-black text-slate-900">核心设备及辅材</h3>
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">点击查看详情</span>
                </div>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                  {currentSolution.devices.map((device, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setSelectedDevice(device);
                        setView('device-detail');
                      }}
                      className={`p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-all ${idx !== currentSolution.devices.length - 1 ? 'border-b border-slate-50' : ''}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-indigo-900 border border-slate-100/50">
                          <Cpu className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-slate-900">{device.name}</h4>
                          <p className="text-[10px] text-slate-400 font-bold mt-0.5">{device.model}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-black text-slate-900">{device.price}</p>
                          <p className="text-[10px] text-slate-400 font-bold">x{device.count}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-200" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50">
              <button 
                onClick={() => {
                  setAppliedSolution(currentSolution);
                  setView('project-detail');
                }}
                className="w-full py-4 bg-indigo-900 text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 hover:bg-indigo-800 transition-all active:scale-95"
              >
                应用选中方案 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {view === 'solution-detail' && (
          <motion.div
            key="solution-detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="bg-white px-6 py-4 sticky top-0 z-50 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <button onClick={() => setView('ai-solutions')}>
                  <ArrowLeft className="w-6 h-6 text-slate-900" />
                </button>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">京智 JINGZHI</p>
                  <h1 className="text-lg font-black text-slate-900">方案详情与清单</h1>
                </div>
                <button>
                  <Share2 className="w-6 h-6 text-slate-900" />
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto pb-32">
              {/* Top Banner */}
              <div className="m-6 bg-indigo-900 rounded-3xl p-6 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <p className="text-indigo-200 text-xs font-medium mb-1">当前选中方案</p>
                    <h2 className="text-2xl font-black">标准型方案</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-indigo-200 text-xs font-medium mb-1">总预算预估</p>
                    <h2 className="text-3xl font-black">¥ 186,500</h2>
                  </div>
                </div>
              </div>

              {/* Multi-dimensional Analysis */}
              <div className="mx-6 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-5 bg-indigo-900 rounded-full"></div>
                    <h2 className="text-lg font-black text-slate-900">方案多维分析</h2>
                  </div>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-lg">综合得分 9.2</span>
                </div>
                
                {/* Radar Chart Placeholder */}
                <div className="relative w-full aspect-square max-w-[280px] mx-auto mb-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    {/* Grid Lines */}
                    {[20, 40, 60, 80, 100].map((r) => (
                      <polygon
                        key={r}
                        points="50,0 97.5,34.5 79.4,90.5 20.6,90.5 2.5,34.5"
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth="0.5"
                        transform={`scale(${r/100}) translate(${(100-r)/2}, ${(100-r)/2})`}
                        className="origin-center"
                      />
                    ))}
                    {/* Axis Lines */}
                    <line x1="50" y1="50" x2="50" y2="0" stroke="#f1f5f9" strokeWidth="0.5" />
                    <line x1="50" y1="50" x2="97.5" y2="34.5" stroke="#f1f5f9" strokeWidth="0.5" />
                    <line x1="50" y1="50" x2="79.4" y2="90.5" stroke="#f1f5f9" strokeWidth="0.5" />
                    <line x1="50" y1="50" x2="20.6" y2="90.5" stroke="#f1f5f9" strokeWidth="0.5" />
                    <line x1="50" y1="50" x2="2.5" y2="34.5" stroke="#f1f5f9" strokeWidth="0.5" />
                    
                    {/* Labels */}
                    <text x="50" y="-5" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#94a3b8">性能</text>
                    <text x="102" y="35" textAnchor="start" fontSize="4" fontWeight="bold" fill="#94a3b8">成本</text>
                    <text x="85" y="98" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#94a3b8">可靠性</text>
                    <text x="15" y="98" textAnchor="middle" fontSize="4" fontWeight="bold" fill="#94a3b8">扩展性</text>
                    <text x="-2" y="35" textAnchor="end" fontSize="4" fontWeight="bold" fill="#94a3b8">AI能力</text>

                    {/* Data Polygon */}
                    <polygon
                      points="50,10 88,38 75,82 30,85 15,40"
                      fill="rgba(79, 70, 229, 0.1)"
                      stroke="#4f46e5"
                      strokeWidth="1.5"
                    />
                    {/* Data Points */}
                    <circle cx="50" cy="10" r="1.5" fill="#4f46e5" />
                    <circle cx="88" cy="38" r="1.5" fill="#4f46e5" />
                    <circle cx="75" cy="82" r="1.5" fill="#4f46e5" />
                    <circle cx="30" cy="85" r="1.5" fill="#4f46e5" />
                    <circle cx="15" cy="40" r="1.5" fill="#4f46e5" />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-y-3 bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-600">性能表现优异</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-600">成本控制适中</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-600">可靠性极高</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-600">具备基础AI</span>
                  </div>
                </div>
              </div>

              {/* Configuration Logic */}
              <div className="mx-6 mt-6 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-5 bg-indigo-900 rounded-full"></div>
                  <h2 className="text-lg font-black text-slate-900">配置逻辑说明</h2>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6">
                  <p className="text-sm font-black text-indigo-900 mb-4">
                    核心思路：<span className="font-bold text-slate-600">采用“前端全面感知 + 边缘智能分析 + 中心存储管理”架构。</span>
                  </p>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 bg-indigo-900 rounded-full mt-1.5 shrink-0"></div>
                      <p className="text-xs font-bold text-slate-500 leading-relaxed">前端配置400万像素星光级摄像机，保证夜间低照度环境成像。</p>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 bg-indigo-900 rounded-full mt-1.5 shrink-0"></div>
                      <p className="text-xs font-bold text-slate-500 leading-relaxed">关键出入口部署人脸抓拍机，配合后端NVR实现人脸检索。</p>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 bg-indigo-900 rounded-full mt-1.5 shrink-0"></div>
                      <p className="text-xs font-bold text-slate-500 leading-relaxed">存储设计采用H.265编码，每路存储30天，配置RAID5冗余。</p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* BOM List */}
              <div className="mx-6 mt-6 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-5 bg-indigo-900 rounded-full"></div>
                    <h2 className="text-lg font-black text-slate-900">设备清单 (BOM)</h2>
                  </div>
                  <button className="flex items-center gap-1 text-indigo-600 text-xs font-bold">
                    <Download className="w-3.5 h-3.5" /> 下载Excel
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="flex justify-between text-[10px] font-bold text-slate-300 uppercase tracking-widest border-b border-slate-50 pb-2">
                    <span>设备名称 / 型号</span>
                    <div className="flex gap-12">
                      <span>数量</span>
                      <span>单价</span>
                    </div>
                  </div>

                  {[
                    { name: '400万星光级枪机', model: 'DS-2CD3T46WD-I3', count: 32, price: '¥ 850', brand: '海康威视', specs: ['400万像素', '星光级低照度', 'H.265编码', 'IP67防水'], desc: '采用高性能传感器，图像清晰度高，支持智能红外，夜视距离长达50米。' },
                    { name: '32路网络硬盘录像机', model: 'DS-7932N-I4', count: 1, price: '¥ 2,800', brand: '海康威视', specs: ['32路接入', '4盘位', '4K输出', '双网口'], desc: '支持多路高清视频接入，具备强大的解码能力和存储稳定性。' },
                    { name: '企业级监控硬盘 8TB', model: 'ST8000VX004', count: 4, price: '¥ 1,450', brand: '希捷', specs: ['8TB容量', 'RV传感器', '24/7全天候', '3年质保'], desc: '专为视频监控设计，支持高并发读写，确保数据存储安全。' },
                    { name: '千兆PoE交换机 24口', model: 'TL-SF1024P', count: 2, price: '¥ 1,200', brand: 'TP-LINK', specs: ['24口千兆', 'PoE+供电', '250W总功率', '即插即用'], desc: '提供高速稳定的网络传输，支持远距离PoE供电。' },
                    { name: '辅材及安装调试费', model: '--', count: 1, price: '¥ 12,000', brand: '定制', isCustom: true, specs: ['线缆辅材', '安装施工', '系统调试', '售后保障'], desc: '包含项目所需的各类线缆、支架以及专业技术人员的安装调试服务。' },
                  ].map((item, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setSelectedDevice(item);
                        setView('device-detail');
                      }}
                      className="flex justify-between items-start cursor-pointer hover:bg-slate-50 -mx-4 px-4 py-2 rounded-xl transition-all"
                    >
                      <div className="space-y-1">
                        <h3 className="text-sm font-black text-slate-900">{item.name}</h3>
                        <p className="text-[10px] text-slate-400 font-bold">{item.model}</p>
                        <span className={`inline-block px-2 py-0.5 rounded text-[8px] font-black uppercase ${item.isCustom ? 'bg-slate-100 text-slate-400' : 'bg-indigo-50 text-indigo-600'}`}>
                          {item.brand}
                        </span>
                      </div>
                      <div className="flex gap-10 items-center">
                        <span className="text-sm font-black text-slate-900 w-8 text-center">{item.count}</span>
                        <span className="text-sm font-black text-slate-900 w-20 text-right">{item.price}</span>
                      </div>
                    </div>
                  ))}

                  <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                    <h3 className="text-lg font-black text-slate-900">清单合计</h3>
                    <p className="text-2xl font-black text-indigo-900">¥ 186,500</p>
                  </div>

                  <p className="text-[10px] text-slate-300 font-medium text-center">
                    * 以上价格仅供参考，实际成交价以供应商报价为准
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50">
              <div className="flex gap-4">
                <button className="w-16 h-14 bg-white border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-slate-50 transition-all active:scale-95">
                  <Headset className="w-5 h-5 text-slate-400" />
                  <span className="text-[8px] font-bold text-slate-400">咨询专家</span>
                </button>
                <button 
                  onClick={() => setView('project-detail')}
                  className="flex-1 py-4 bg-indigo-900 text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 hover:bg-indigo-800 transition-all active:scale-95"
                >
                  <ClipboardCheck className="w-5 h-5" /> 应用并导出报告
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'device-detail' && selectedDevice && (
          <motion.div
            key="device-detail"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-white flex flex-col font-sans"
          >
            {/* Header */}
            <header className="px-6 py-4 flex items-center justify-between border-b border-slate-50 sticky top-0 bg-white z-50">
              <button onClick={() => setView('solution-detail')}>
                <ArrowLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-lg font-black text-slate-900">设备详情</h1>
              <button>
                <MoreVertical className="w-6 h-6 text-slate-900" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto">
              {/* Device Image */}
              <div className="aspect-square bg-slate-50 flex items-center justify-center p-12 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20"></div>
                <div className="w-64 h-64 bg-white rounded-[3rem] shadow-2xl shadow-indigo-900/10 flex items-center justify-center relative z-10 overflow-hidden border border-slate-100">
                  <Cpu className="w-32 h-32 text-indigo-100" />
                  <img 
                    src={`https://picsum.photos/seed/${selectedDevice.name}/600/600`} 
                    alt={selectedDevice.name}
                    className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Device Info */}
              <div className="px-8 pt-8 pb-32">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg uppercase tracking-widest">
                    {selectedDevice.brand}
                  </span>
                  {selectedDevice.isCustom && (
                    <span className="px-3 py-1 bg-slate-100 text-slate-400 text-[10px] font-black rounded-lg uppercase tracking-widest">
                      定制服务
                    </span>
                  )}
                </div>
                <h2 className="text-3xl font-black text-slate-900 leading-tight mb-2">{selectedDevice.name}</h2>
                <p className="text-sm font-bold text-slate-400 mb-8">{selectedDevice.model}</p>

                <div className="flex items-end justify-between mb-10">
                  <div>
                    <p className="text-xs text-slate-400 font-bold mb-1">参考单价</p>
                    <p className="text-4xl font-black text-indigo-900">{selectedDevice.price}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-12 h-12 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Specs */}
                <div className="space-y-8">
                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1.5 h-4 bg-indigo-900 rounded-full"></div>
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">核心参数</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedDevice.specs?.map((spec: string, i: number) => (
                        <div key={i} className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                          <p className="text-xs font-black text-slate-900">{spec}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1.5 h-4 bg-indigo-900 rounded-full"></div>
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">产品描述</h3>
                    </div>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed bg-slate-50 rounded-2xl p-6 border border-slate-100/50">
                      {selectedDevice.desc}
                    </p>
                  </section>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50 flex gap-4">
              <button 
                onClick={() => setView('solution-detail')}
                className="flex-1 py-4 border border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-slate-50 transition-all"
              >
                返回列表
              </button>
              <button 
                onClick={() => {
                  setSelectedAlternative(null);
                  setView('device-replacement');
                }}
                className="flex-[2] py-4 bg-indigo-900 text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 hover:bg-indigo-800 transition-all active:scale-95"
              >
                <RefreshCw className="w-5 h-5" /> 寻找替代品
              </button>
            </div>
          </motion.div>
        )}

        {view === 'device-replacement' && selectedDevice && (
          <motion.div
            key="device-replacement"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="bg-white px-6 py-4 sticky top-0 z-50 border-b border-slate-100 flex items-center justify-between">
              <button onClick={() => setView('device-detail')}>
                <ArrowLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-lg font-black text-slate-900">智能设备替换</h1>
              <div className="w-6"></div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
              {/* Recommended Device (Source) */}
              <section>
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-3">当前推荐设备</p>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-900 flex items-center justify-center">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900">{selectedDevice.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold">{selectedDevice.brand} · {selectedDevice.model}</p>
                    </div>
                  </div>
                  <p className="text-sm font-black text-indigo-900">{selectedDevice.price}</p>
                </div>
              </section>

              {/* AI Alternatives List */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">AI 智能平替方案</h3>
                </div>
                <div className="space-y-4">
                  {mockAlternatives.map((alt, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedAlternative(alt)}
                      className={`bg-white p-6 rounded-3xl border transition-all cursor-pointer ${selectedAlternative?.model === alt.model ? 'border-indigo-900 ring-4 ring-indigo-900/5' : 'border-slate-100 shadow-sm hover:border-slate-200'}`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center">
                            <Cpu className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-slate-900">{alt.name}</h4>
                            <p className="text-[10px] text-slate-400 font-bold">{alt.brand} · {alt.model}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-slate-900">{alt.price}</p>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${alt.analysis.price.includes('降低') ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                            {alt.analysis.price}
                          </span>
                        </div>
                      </div>
                      
                      {/* Quick Comparison Bar */}
                      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-50">
                        <div className="text-center">
                          <p className="text-[8px] font-bold text-slate-300 uppercase mb-1">性能</p>
                          <p className="text-[10px] font-black text-slate-600">{alt.analysis.performance}</p>
                        </div>
                        <div className="text-center border-x border-slate-50">
                          <p className="text-[8px] font-bold text-slate-300 uppercase mb-1">可靠性</p>
                          <p className="text-[10px] font-black text-slate-600">{alt.analysis.reliability}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[8px] font-bold text-slate-300 uppercase mb-1">核心优势</p>
                          <p className="text-[10px] font-black text-indigo-600">{alt.analysis.advantage}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Detailed Comparison Matrix (Visible when alternative selected) */}
              {selectedAlternative && (
                <motion.section
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-indigo-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                  <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-400" />
                    深度对比分析
                  </h3>
                  
                  <div className="space-y-6">
                    {[
                      { label: '品牌定位', source: selectedDevice.brand, target: selectedAlternative.brand },
                      { label: '核心规格', source: selectedDevice.specs[0], target: selectedAlternative.specs[0] },
                      { label: '防护等级', source: selectedDevice.specs[3], target: selectedAlternative.specs[3] },
                      { label: '预估寿命', source: '5-8 年', target: '4-6 年' },
                    ].map((row, idx) => (
                      <div key={idx} className="grid grid-cols-3 items-center gap-4">
                        <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{row.label}</div>
                        <div className="text-xs font-bold text-white/80">{row.source}</div>
                        <div className="text-xs font-black text-amber-400">{row.target}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-4 bg-white/10 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-white/60 uppercase mb-2">AI 决策建议</p>
                    <p className="text-xs font-medium leading-relaxed">
                      该替代方案在保持核心监控能力的同时，可为您节省约 <span className="text-amber-400 font-black">15%</span> 的单机采购成本。虽然在品牌溢价和极端环境下的可靠性略逊于原方案，但对于普通室内/半室外场景，其性价比极高。
                    </p>
                  </div>
                </motion.section>
              )}
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50">
              <button 
                disabled={!selectedAlternative}
                onClick={() => {
                  // In a real app, we would update the solution data here
                  // For this demo, we'll just go back to the applied solution view
                  setView('applied-solution');
                }}
                className={`w-full py-4 ${selectedAlternative ? 'bg-indigo-900' : 'bg-slate-100 text-slate-300'} text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 transition-all active:scale-95`}
              >
                确认替换并更新方案 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {view === 'applied-solution' && appliedSolution && (
          <motion.div
            key="applied-solution"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="min-h-screen bg-slate-50 flex flex-col font-sans"
          >
            {/* Header */}
            <header className="bg-white px-6 py-4 sticky top-0 z-50 border-b border-slate-100 flex items-center justify-between">
              <button onClick={() => setView('project-detail')}>
                <ArrowLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-lg font-black text-slate-900">子项目方案</h1>
              <div className="w-6"></div>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
              <div className="bg-white rounded-[2.5rem] p-8 border border-emerald-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-lg uppercase tracking-widest">
                      已应用方案
                    </span>
                    {isQuoted && (
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg uppercase tracking-widest">
                        已发起询价
                      </span>
                    )}
                  </div>
                  
                  <h2 className="text-2xl font-black text-slate-900">{appliedSolution.title}</h2>
                  <p className="text-sm font-bold text-slate-400 mt-1">{appliedSolution.desc}</p>
                  
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-indigo-900">{appliedSolution.price}</span>
                    <span className="text-xs font-bold text-slate-400">/年 (预估)</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                {appliedSolution.metrics.slice(0, 2).map((metric: any, idx: number) => (
                  <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-indigo-900 mb-4">
                      {metric.icon}
                    </div>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">{metric.label}</p>
                    <p className="text-sm font-black text-slate-900">{metric.value}</p>
                  </div>
                ))}
              </div>

              {/* Device List Shortcut */}
              <section>
                <h3 className="text-sm font-black text-slate-900 mb-4 uppercase tracking-widest">包含设备清单</h3>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                  {appliedSolution.devices.map((device: any, idx: number) => (
                    <div 
                      key={idx}
                      onClick={() => {
                        setSelectedDevice(device);
                        setView('device-detail');
                      }}
                      className={`p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-all ${idx !== appliedSolution.devices.length - 1 ? 'border-b border-slate-50' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-indigo-900">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-900">{device.name}</p>
                          <p className="text-[8px] text-slate-400 font-bold">{device.model}</p>
                        </div>
                      </div>
                      <span className="text-xs font-black text-slate-900">x{device.count}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setView('solution-detail')}
                  className="w-full mt-4 py-3 text-xs font-black text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all"
                >
                  查看完整 BOM 清单
                </button>
              </section>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-8 z-50 flex gap-4">
              <button 
                onClick={() => setView('ai-solutions')}
                className="flex-1 py-4 border border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-slate-50 transition-all"
              >
                更换方案
              </button>
              <button 
                disabled={isQuoted}
                onClick={() => setIsQuoted(true)}
                className={`flex-[2] py-4 ${isQuoted ? 'bg-emerald-500' : 'bg-indigo-900'} text-white font-bold rounded-2xl shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-2 transition-all active:scale-95`}
              >
                {isQuoted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> 询价请求已发送
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" /> 立即询价
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
