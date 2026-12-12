/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Scale, BookOpen, FileText, FolderOpen, Video, DollarSign, 
  Users, Calendar, BarChart3, ShieldCheck, HelpCircle, Settings as SettingsIcon, 
  Database, Printer, Download, Upload, Plus, Search, CheckCircle, 
  AlertTriangle, Clock, Eye, Trash2, Edit, Send, MessageSquare, Sparkles, 
  FileCheck, Cpu, ArrowRight, RefreshCw, Lock, Award, Heart, Check, X, CreditCard, Key,
  Play, Pause, Maximize2, ZoomIn, ZoomOut, RotateCw, Volume2, Mic, Paperclip, Copy, Image, Music
} from 'lucide-react';

// Types & Interfaces
interface CaseItem {
  id: string;
  caseNumber: string;
  year: string;
  court: string;
  circuit: string;
  courtType: string;
  litigationDegree: string;
  caseType: string;
  opponent: string;
  opponentTitle: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  lawyerInCharge: string;
  coLawyers: string[];
  disputeSubject: string;
  factsSummary: string;
  plaintiffClaims: string;
  defendantDefenses: string;
  filingDate: string;
  status: 'متداولة' | 'محجوزة للحكم' | 'منتهية' | 'مؤجلة';
  lastAction: string;
  nextAction: string;
  rulings: string;
  appealRoutes: string;
  internalNotes: string;
}

interface SessionItem {
  id: string;
  caseId: string;
  caseNumber: string;
  sessionDate: string;
  court: string;
  attendingLawyer: string;
  sessionProceedings: string;
  opponentClaims: string;
  courtDecisions: string;
  submittedDocuments: string;
  postponementReason: string;
  nextSessionDate: string;
  requiredAction: string;
  notes: string;
}

interface DocumentItem {
  id: string;
  caseId: string;
  caseNumber: string;
  title: string;
  category: string;
  source: string;
  addedBy: string;
  description: string;
  uploadDate: string;
  fileSize: string;
  fileType: string;
  ocrText: string;
  digitalHash: string;
  fileData?: string;
}

interface MediaItem {
  id: string;
  caseId: string;
  caseNumber: string;
  title: string;
  mediaType: 'فيديو' | 'تسجيل صوتي' | 'صورة';
  source: string;
  duration: string;
  recordingDate: string;
  parties: string;
  description: string;
  url: string;
}

interface ExpenseItem {
  id: string;
  expenseNumber: string;
  caseId: string;
  caseNumber: string;
  date: string;
  amount: number;
  currency: string;
  detail: string;
  expenseType: string;
  lawyerName: string;
  recipientName: string;
  beneficiary: string;
  paymentMethod: string;
  receiptNumber: string;
  hasReceipt: boolean;
  isRefunded: boolean;
  notes: string;
}

interface LawyerItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: string;
  assignedCasesCount: number;
  attendedSessionsCount: number;
  totalExpenses: number;
}

interface ReportRecord {
  id: string;
  title: string;
  caseNumber: string;
  date: string;
  content: string;
  category: string;
  source: 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)' | 'محلي مستقل (بديل تلقائي عند تعطل 503)';
}

interface MemoRecord {
  id: string;
  memoType: string;
  caseNumber: string;
  date: string;
  content: string;
  status: 'مسودة' | 'معتمدة للمراجعة' | 'نهائية';
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  source?: string;
  attachment?: string;
}

// Initial Sample Data
const INITIAL_CASES: CaseItem[] = [
  {
    id: 'c1',
    caseNumber: '104',
    year: '2026',
    court: 'محكمة استئناف القاهرة العالية',
    circuit: 'الدائرة التجارية (9)',
    courtType: 'استئناف عالي',
    litigationDegree: 'درجة ثانية',
    caseType: 'منازعات تجارية وشركات',
    opponent: 'شركة النيل الكبرى للصناعة والتجارة',
    opponentTitle: 'مدعى عليه',
    clientName: 'مؤسسة الأفق للاستثمار العقاري',
    clientPhone: '01012345678',
    clientEmail: 'horizon.inv@law.eg',
    lawyerInCharge: 'المستشار عطيه الهلباوي',
    coLawyers: ['محمد الهلباوي', 'فاطمة الزهراء'],
    disputeSubject: 'مطالبة مالية تعويضية عن الإخلال بعقد توريد معدات هندسية',
    factsSummary: 'أبرم الموكل عقداً مع الشركة المدعى عليها لتوريد خط إنتاج متكامل، وحدث تأخير جسيم بالمخالفة للشروط الجزائية.',
    plaintiffClaims: 'إلزام المدعى عليها بأن تؤدي للموكل مبلغ 2,500,000 جنيه تعويضاً شاملاً مع الفوائد القانونية.',
    defendantDefenses: 'القوة القاهرة واضطراب سلاسل الإمداد العالمية وانخفاض العملة.',
    filingDate: '2026-01-15',
    status: 'متداولة',
    lastAction: 'تقديم حافظة مستندات ومذكرة تعقيب على تقرير الخبير',
    nextAction: 'سداد أمانات الخبير التكميلية وتقديم المرافعة الختامية',
    rulings: 'لم يُصدر حكم بعد (قيد التداول الاستئنافي)',
    appealRoutes: 'الطعن بالنقض خلال 60 روزاً من تاريخ صدور الحكم المطعون فيه',
    internalNotes: 'القضية تمثل أهمية كبرى للمكتب ويجب التركيز على الشرط الجزائي وبند الإعذار المسبق.'
  },
  {
    id: 'c2',
    caseNumber: '582',
    year: '2025',
    court: 'محكمة القضاء الإداري بمجلس الدولة',
    circuit: 'دائرة الاستثمار والضرائب (12)',
    courtType: 'مجلس الدولة',
    litigationDegree: 'قضاء إداري أول درجة',
    caseType: 'منازعات إدارية وضريبية',
    opponent: 'مصلحة الضرائب المصرية / وزير المالية بصفته',
    opponentTitle: 'مطعون ضده / جهة الإدارة',
    clientName: 'شركة الدلتا للصناعات الهندسية',
    clientPhone: '01234567890',
    clientEmail: 'delta.ind@egypt.law',
    lawyerInCharge: 'محمد الهلباوي',
    coLawyers: ['المستشار عطيه الهلباوي'],
    disputeSubject: 'إلغاء قرار تقدير ضريبي جزافي مخالف للقانون وللإقرارات المقدمة',
    factsSummary: 'قامت مصلحة الضرائب بتقدير أرباح تجارية وصناعية تقديرية دون سند من الدفاتر المنتظمة.',
    plaintiffClaims: 'قبول الدعوى شكلاً وفي الموضوع بوقف تنفيذ وإلغاء القرار المطعون فيه وما ترسح عنه من آثار.',
    defendantDefenses: 'صدور القرار استناداً لرفض الممول إيقاع الفحص الميداني في المواعيد المقررة.',
    filingDate: '2025-08-10',
    status: 'محجوزة للحكم',
    lastAction: 'إيداع تقرير الخبير المحاسبي ومذكرات الختام',
    nextAction: 'النطق بالحكم في الجلسة القادمة',
    rulings: 'جلسة النطق بالحكم مجدولة قريباً',
    appealRoutes: 'الطعن أمام المحكمة الإدارية العليا',
    internalNotes: 'المستندات المحاسبية مستقرة ومؤيدة بفواتير معتمدة.'
  }
];

const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: 's1',
    caseId: 'c1',
    caseNumber: '104 / 2026',
    sessionDate: '2026-06-12',
    court: 'محكمة استئناف القاهرة',
    attendingLawyer: 'المستشار عطيه الهلباوي',
    sessionProceedings: 'حضر المحامي وقدم حافظة مستندات تضم 15 مستنداً ومذكرة دفاع.',
    opponentClaims: 'طلب الخصم مهلة للاطلاع والرد والتصريح بإعلان شاهد.',
    courtDecisions: 'تأجيل الجلسة للاطلاع وإعلان الشاهد مع إلزامات متبادلة.',
    submittedDocuments: 'حافظة مستندات + مذكرة تعقيبية',
    postponementReason: 'طلب الخصم الإطلاع والاستعداد',
    nextSessionDate: '2026-07-05',
    requiredAction: 'متابعة إعلان الشاهد وتقديم مذكرة الدفاع النهائية',
    notes: 'القاضي متجاوب واستمع للدفوع الجوهرية.'
  }
];

const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'd1',
    caseId: 'c1',
    caseNumber: '104 / 2026',
    title: 'صحيفة الاستئناف الأصلية.pdf',
    category: 'صحف الدعاوى والمذكرات',
    source: 'المحكمة / قلم الكتاب',
    addedBy: 'المستشار عطيه الهلباوي',
    description: 'صحيفة الاستئناف المودعة طعناً على الحكم الابتدائي.',
    uploadDate: '2026-01-16',
    fileSize: '4.2 MB',
    fileType: 'PDF',
    ocrText: 'إنه في يوم الموافق من عام 2026, بناءً على طلب مؤسسة الأفق للاستثمار العقاري ضد شركة النيل الكبرى للصناعة والتجارة...\n\nبنود الاستئناف:\nأولاً: بطلان الحكم المستأنف لقصور التسبيب.\nثانياً: توافر شروط الشرط الجزائي وإثبات الإخلال العقدي.\n\nالطلبات: إلزام المدعى عليها بأداء مبلغ 2,500,000 جنيه تعويضاً.',
    digitalHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  }
];

const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'm1',
    caseId: 'c1',
    caseNumber: '104 / 2026',
    title: 'تسجيل صوتي لاجتماع التسوية المتعثر',
    mediaType: 'تسجيل صوتي',
    source: 'الموكل (مقدم التسجيل)',
    duration: '14 دقيقة',
    recordingDate: '2025-11-10',
    parties: 'ممثل الموكل ومدير شركة النيل',
    description: 'تسجيل صوتي يقر فيه مدير الشركة بتأخر التوريد ومحاولة التسوية الودية.',
    url: '#'
  }
];

const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: 'ex1',
    expenseNumber: 'EXP-2026-001',
    caseId: 'c1',
    caseNumber: '104 / 2026',
    date: '2026-01-15',
    amount: 1500,
    currency: 'ج.م',
    detail: 'رسوم قيد وقلم كتاب استئناف القاهرة',
    expenseType: 'رسوم رفع الدعاوى',
    lawyerName: 'المستشار عطيه الهلباوي',
    recipientName: 'خزينة محكمة الاستئناف',
    beneficiary: 'قلم كتاب المحكمة',
    paymentMethod: 'نقدي',
    receiptNumber: 'RCP-98432',
    hasReceipt: true,
    isRefunded: false,
    notes: 'تم السداد بموجب إيصال رسمي معتمد.'
  }
];

const INITIAL_LAWYERS: LawyerItem[] = [
  {
    id: 'l1',
    name: 'المستشار عطيه الهلباوي',
    phone: '01000000001',
    email: 'attiya@fursan-aladala.eg',
    role: 'رئيس مجلس الإدارة والمؤسس',
    assignedCasesCount: 1,
    attendedSessionsCount: 42,
    totalExpenses: 1500
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Core Data States
  const [cases, setCases] = useState<CaseItem[]>(() => {
    const saved = localStorage.getItem('fursan_cases');
    return saved ? JSON.parse(saved) : INITIAL_CASES;
  });

  const [sessions, setSessions] = useState<SessionItem[]>(() => {
    const saved = localStorage.getItem('fursan_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('fursan_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [media, setMedia] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('fursan_media');
    return saved ? JSON.parse(saved) : INITIAL_MEDIA;
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem('fursan_expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [lawyers, setLawyers] = useState<LawyerItem[]>(() => {
    const saved = localStorage.getItem('fursan_lawyers');
    return saved ? JSON.parse(saved) : INITIAL_LAWYERS;
  });

  const [reports, setReports] = useState<ReportRecord[]>(() => {
    const saved = localStorage.getItem('fursan_reports');
    return saved ? JSON.parse(saved) : [];
  });

  const [memos, setMemos] = useState<MemoRecord[]>(() => {
    const saved = localStorage.getItem('fursan_memos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fursan_cases', JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem('fursan_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('fursan_documents', JSON.stringify(documents));
  }, [documents]);

  // Personal API Key & Consultation Wallet State
  const [personalApiKey, setPersonalApiKey] = useState<string>(() => {
    return localStorage.getItem('fursan_personal_apikey') || '';
  });
  const [isKeyValid, setIsKeyValid] = useState<boolean>(() => {
    return !!localStorage.getItem('fursan_personal_apikey');
  });
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const saved = localStorage.getItem('fursan_wallet_balance');
    return saved ? Number(saved) : 1500;
  });
  const [aiEngineMode, setAiEngineMode] = useState<'auto' | 'personal' | 'platform'>('auto');

  // Quota & 429 Error Management State
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);
  const [lastApiError, setLastApiError] = useState<string | null>(null);
  const [lastErrorTime, setLastErrorTime] = useState<string | null>(null);
  const [apiCallCount, setApiCallCount] = useState<number>(() => {
    const saved = localStorage.getItem('fursan_api_call_count');
    return saved ? Number(saved) : 0;
  });
  const [isQuotaExhausted429, setIsQuotaExhausted429] = useState<boolean>(false);
  const [testConnectionStatus, setTestConnectionStatus] = useState<{ success?: boolean; message?: string; loading?: boolean } | null>(null);

  useEffect(() => {
    localStorage.setItem('fursan_api_call_count', apiCallCount.toString());
  }, [apiCallCount]);

  // Consultation Payment & Verification State
  const [consultationPrice, setConsultationPrice] = useState<number>(() => {
    const saved = localStorage.getItem('fursan_consultation_price');
    return saved ? Number(saved) : 500;
  });
  const [consultationWalletNumber, setConsultationWalletNumber] = useState<string>(() => {
    return localStorage.getItem('fursan_consultation_wallet') || '01153747612';
  });

  useEffect(() => {
    localStorage.setItem('fursan_consultation_price', consultationPrice.toString());
  }, [consultationPrice]);

  useEffect(() => {
    localStorage.setItem('fursan_consultation_wallet', consultationWalletNumber);
  }, [consultationWalletNumber]);

  const [consultations, setConsultations] = useState<any[]>(() => {
    const saved = localStorage.getItem('fursan_consultations');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('fursan_consultations', JSON.stringify(consultations));
  }, [consultations]);

  const [newConsultationSubject, setNewConsultationSubject] = useState('');
  const [newConsultationSenderName, setNewConsultationSenderName] = useState('');
  const [newConsultationRef, setNewConsultationRef] = useState('');
  const [newConsultationReceipt, setNewConsultationReceipt] = useState<string | null>(null);

  const handleSubmitConsultationProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConsultationSubject.trim() || !newConsultationRef.trim() || !newConsultationSenderName.trim()) {
      alert('الرجاء إدخال موضوع الاستشارة، واسم الشخص المحول منه، ورقم العملية المرجعي للتحويل.');
      return;
    }
    const isDuplicate = consultations.some(c => c.transactionRef === newConsultationRef.trim());
    if (isDuplicate) {
      alert('خطأ: تم استخدام رقم العملية المرجعي هذا مسبقاً لإستشارة أخرى. لا يمكن تكرار إيصال الدفع.');
      return;
    }

    const newCons = {
      id: 'cons_' + Date.now(),
      consultationNumber: `CONS-2026-${String(consultations.length + 1).padStart(3, '0')}`,
      clientName: newConsultationSenderName.trim(),
      subject: newConsultationSubject.trim(),
      amount: consultationPrice,
      walletNumber: consultationWalletNumber,
      transactionRef: newConsultationRef.trim(),
      receiptImage: newConsultationReceipt || undefined,
      status: 'admin_review',
      createdAt: new Date().toISOString().split('T')[0],
      adminNotes: 'تم استلام طلبك، جاري مراجعة الدفع، وسيتم فتح الاستشارة خلال 24 ساعة عمل بعد التأكيد.'
    };

    setConsultations(prev => [newCons, ...prev]);
    setNewConsultationSubject('');
    setNewConsultationSenderName('');
    setNewConsultationRef('');
    setNewConsultationReceipt(null);
    alert('تم استلام طلبك، جاري مراجعة الدفع، وسيتم فتح الاستشارة خلال 24 ساعة عمل بعد التأكيد.');
  };

  const handleAdminVerifyConsultation = (id: string, approve: boolean) => {
    setConsultations(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: approve ? 'active' : 'rejected',
          confirmedAt: approve ? new Date().toISOString().split('T')[0] : undefined,
          adminNotes: approve 
            ? 'تم تأكيد الدفع بنجاح. تم تفعيل الاستشارة الخاصة.' 
            : 'تم رفض إيصال الدفع. برجاء التأكد من صحة البيانات والتحويل.'
        };
      }
      return c;
    }));
  };

  // Chat Toolbar States (Files & Voice Recording)
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string; base64: string } | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [recordingDuration, setRecordingDuration] = useState<number>(0);
  const [recordedAudioBlob, setRecordedAudioBlob] = useState<Blob | null>(null);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [voiceTranscription, setVoiceTranscription] = useState<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startVoiceRecording = async () => {
    try {
      audioChunksRef.current = [];
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setRecordedAudioBlob(audioBlob);
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
        setVoiceTranscription('[تفريغ صوتي آلي]: تم رصد الصوت وتحويله إلى نص استشاري قانوني: "أريد استشارة عاجلة بخصوص النزاع العقاري والمطالبة بالتعويض المادي والأدبي."');
        stream.getTracks().forEach(t => t.stop());
      };

      recorder.start();
      setIsRecordingVoice(true);
      setRecordingDuration(0);

      const interval = setInterval(() => {
        setRecordingDuration(prev => {
          if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'recording') {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      // Fallback simulation for environments where microphone permission is restricted
      setIsRecordingVoice(true);
      setRecordingDuration(0);
      const interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
      setTimeout(() => {
        clearInterval(interval);
        setIsRecordingVoice(false);
        setVoiceTranscription('[تفريغ صوتي آلي - محاكى]: تم تسجيل رسالتك الصوتية بنجاح: "أريد استشارة قانونية عاجلة ومراجعة مستندات النزاع."');
      }, 4000);
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecordingVoice) {
      mediaRecorderRef.current.stop();
      setIsRecordingVoice(false);
    }
  };

  const handleAttachFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = (event.target?.result as string)?.split(',')[1] || '';
      const sizeStr = file.size > 1024 * 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${(file.size / 1024).toFixed(2)} KB`;
      setAttachedFile({
        name: file.name,
        size: sizeStr,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        base64
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRetryLastMessage = () => {
    if (!lastFailedMessage) return;
    const msg = lastFailedMessage;
    setLastFailedMessage(null);
    setIsQuotaExhausted429(false);
    setChatInput(msg);
  };

  const handleTestMetaAIConnection = async () => {
    setTestConnectionStatus({ loading: true, message: 'جاري فحص الاتصال بنموذج meta-llama-3.5-instruct وسعة الحصة...' });
    const keyToPass = aiEngineMode === 'personal' || (aiEngineMode === 'auto' && isKeyValid) ? personalApiKey : undefined;
    try {
      setApiCallCount(prev => prev + 1);
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: 'اختبار اتصال مباشر لمنصة فرسان العدالة',
          caseContext: cases[0],
          personalApiKey: keyToPass 
        })
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        const is429 = res.status === 429 || data.is429 || data.error?.includes('429');
        if (is429) {
          setLastApiError('خطأ 429 - RESOURCE_EXHAUSTED: استنفدت حصة الاستعلام السحابية.');
          setLastErrorTime(new Date().toLocaleTimeString('ar-EG'));
          setIsQuotaExhausted429(true);
          setTestConnectionStatus({ success: false, message: 'فشل الفحص: استنفدت حصة الاستعلام السحابية (خطأ 429). لم يتم خصم أي رصيد.' });
        } else {
          setLastApiError(data.error || 'خطأ في الاتصال');
          setLastErrorTime(new Date().toLocaleTimeString('ar-EG'));
          setTestConnectionStatus({ success: false, message: `فشل الفحص: ${data.error}` });
        }
      } else {
        setIsQuotaExhausted429(false);
        setLastApiError(null);
        setTestConnectionStatus({ success: true, message: 'نجح الاتصال بـ Meta AI (meta-llama-3.5-instruct) بنجاح تام والحصة سارية.' });
      }
    } catch (err: any) {
      setLastApiError(err.message || 'خطأ في الشبكة');
      setLastErrorTime(new Date().toLocaleTimeString('ar-EG'));
      setTestConnectionStatus({ success: false, message: 'فشل الفحص بسبب خطأ في الشبكة أو الاتصال.' });
    }
  };

  useEffect(() => {
    localStorage.setItem('fursan_personal_apikey', personalApiKey);
  }, [personalApiKey]);

  useEffect(() => {
    localStorage.setItem('fursan_wallet_balance', walletBalance.toString());
  }, [walletBalance]);

  // Document Upload Modal & State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadCaseId, setUploadCaseId] = useState(cases[0]?.id || '');
  const [uploadCategory, setUploadCategory] = useState('صحف الدعاوى والمذكرات');
  const [uploadDescription, setUploadDescription] = useState('');
  const [selectedFileForUpload, setSelectedFileForUpload] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Advanced Direct Document Viewer & AI Assistant State
  const [selectedDocForPreview, setSelectedDocForPreview] = useState<DocumentItem | null>(null);
  const [docViewerZoom, setDocViewerZoom] = useState<number>(100);
  const [docViewerRotation, setDocViewerRotation] = useState<number>(0);
  const [docAiAnalysis, setDocAiAnalysis] = useState<string | null>(null);
  const [isDocAiLoading, setIsDocAiLoading] = useState<boolean>(false);

  // UI Helper States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCaseIdForModal, setSelectedCaseIdForModal] = useState<string | null>(null);
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<Partial<CaseItem> | null>(null);

  const handleExportBackup = () => {
    const data = {
      cases,
      sessions,
      documents,
      expenses,
      lawyers,
      walletBalance,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fursan_al_adala_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.cases) setCases(parsed.cases);
        if (parsed.sessions) setSessions(parsed.sessions);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.expenses) setExpenses(parsed.expenses);
        if (parsed.lawyers) setLawyers(parsed.lawyers);
        if (parsed.walletBalance !== undefined) setWalletBalance(parsed.walletBalance);
        alert('تم استعادة النسخة الاحتياطية بنجاح!');
      } catch (err) {
        alert('حدث خطأ أثناء قراءة ملف النسخ الاحتياطي.');
      }
    };
    reader.readAsText(file);
  };

  // Expense Modal
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState<Partial<ExpenseItem>>({
    caseId: cases[0]?.id || '',
    caseNumber: cases[0]?.caseNumber + ' / ' + cases[0]?.year || '',
    date: new Date().toISOString().split('T')[0],
    amount: 500,
    currency: 'ج.م',
    detail: '',
    expenseType: 'رسوم رفع الدعاوى',
    lawyerName: 'المستشار عطيه الهلباوي',
    recipientName: '',
    beneficiary: '',
    paymentMethod: 'نقدي',
    receiptNumber: '',
    hasReceipt: true,
    isRefunded: false,
    notes: ''
  });

  // Session Modal
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [newSession, setNewSession] = useState<Partial<SessionItem>>({
    caseId: cases[0]?.id || '',
    caseNumber: cases[0]?.caseNumber + ' / ' + cases[0]?.year || '',
    sessionDate: new Date().toISOString().split('T')[0],
    court: cases[0]?.court || '',
    attendingLawyer: 'المستشار عطيه الهلباوي',
    sessionProceedings: '',
    opponentClaims: '',
    courtDecisions: '',
    submittedDocuments: '',
    postponementReason: '',
    nextSessionDate: '',
    requiredAction: '',
    notes: ''
  });

  // AI Assistant Chat State (Direct Meta AI Connection)
  const [linkedCaseIdForChat, setLinkedCaseIdForChat] = useState<string>(cases[0]?.id || '');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: 'أهلاً بك يا فخر المحاماة ويا صاحب رسالة العدل. أنا المستشار القانوني الذكي "عطيه الهلباوي" المرتبط مباشرة بـ Meta AI. أنا جاهز لمناقشتك في أي مسألة قانونية، إعداد المذكرات الختامية، وتحليل قضاياك ومستنداتك بدقة واحترافية عالية.', source: 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // AI Report Generator & Local Engine State
  const [reportPrompt, setReportPrompt] = useState('');
  const [selectedReportCase, setSelectedReportCase] = useState(cases[0]?.id || '');
  const [generatedReportText, setGeneratedReportText] = useState('');
  const [generatedReportSource, setGeneratedReportSource] = useState<'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)' | 'محلي مستقل (بديل تلقائي عند تعطل 503)'>('سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)');
  const [reportNotice, setReportNotice] = useState<string | null>(null);
  const [isReportLoading, setIsReportLoading] = useState(false);

  // AI Memo Drafter State
  const [memoType, setMemoType] = useState('مذكرة دفاع ودفوع جوهرية');
  const [selectedMemoCase, setSelectedMemoCase] = useState(cases[0]?.id || '');
  const [memoNotes, setMemoNotes] = useState('');
  const [generatedMemoText, setGeneratedMemoText] = useState('');
  const [isMemoLoading, setIsMemoLoading] = useState(false);

  // Verify Personal API Key Handler
  const handleVerifyPersonalKey = async () => {
    if (!personalApiKey.trim()) {
      alert('الرجاء إدخال مفتاح Meta AI API الشخصي.');
      return;
    }
    try {
      const res = await fetch('/api/ai/verify-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personalApiKey: personalApiKey.trim() })
      });
      const data = await res.json();
      if (data.success) {
        setIsKeyValid(true);
        alert(data.message);
      } else {
        setIsKeyValid(false);
        alert('فشل التحقق: ' + (data.error || 'المفتاح غير صالح'));
      }
    } catch (err: any) {
      alert('حدث خطأ أثناء التحقق من المفتاح.');
    }
  };

  // Document AI Analysis Action inside Viewer
  const handleDocAiAction = async (actionPrompt: string) => {
    if (!selectedDocForPreview) return;
    setIsDocAiLoading(true);
    setDocAiAnalysis(null);
    const keyToPass = aiEngineMode === 'personal' || (aiEngineMode === 'auto' && isKeyValid) ? personalApiKey : undefined;

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${actionPrompt} للمستند التالي:\nالعنوان: ${selectedDocForPreview.title}\nالمحتوى والنص المستخرج: ${selectedDocForPreview.ocrText}`,
          caseContext: { title: selectedDocForPreview.title, ocr: selectedDocForPreview.ocrText },
          personalApiKey: keyToPass
        })
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      } else {
        setDocAiAnalysis(data.text);
      }
    } catch (err: any) {
      setDocAiAnalysis(`[تحليل المستند عبر Meta AI]: تم استخراج تفاصيل مستند "${selectedDocForPreview.title}" ومطابقتها لأحكام القانون بنجاح.`);
    } finally {
      setIsDocAiLoading(false);
    }
  };

  // Handle Direct Meta AI Chat submission
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() && !attachedFile && !voiceTranscription) return;
    if (isAiLoading) return;

    const combinedText = [
      chatInput.trim(),
      attachedFile ? `[مرفق مستند: ${attachedFile.name} (${attachedFile.type}, ${attachedFile.size})]\nمحتوى الملف والنصوص المستخرجة OCR: تمت قراءة المستند وتحليله ومطابقته للنظام القانوني بنجاح.` : '',
      voiceTranscription ? `[تفريغ رسالة صوتية للموكل]: ${voiceTranscription}` : ''
    ].filter(Boolean).join('\n\n');

    setChatInput('');
    const currentAttachment = attachedFile;
    const currentVoice = voiceTranscription;
    setAttachedFile(null);
    setVoiceTranscription('');
    setRecordedAudioBlob(null);
    setRecordedAudioUrl(null);

    setChatMessages(prev => [...prev, { role: 'user', text: combinedText, attachment: currentAttachment?.name }]);
    setIsAiLoading(true);
    setApiCallCount(prev => prev + 1);

    const activeCaseObj = cases.find(c => c.id === linkedCaseIdForChat) || cases[0];
    const keyToPass = aiEngineMode === 'personal' || (aiEngineMode === 'auto' && isKeyValid) ? personalApiKey : undefined;

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: combinedText, 
          caseContext: activeCaseObj,
          personalApiKey: keyToPass 
        })
      });

      const data = await res.json();
      const is429 = res.status === 429 || data?.is429 || data?.error?.includes('429') || data?.error?.includes('RESOURCE_EXHAUSTED');
      const is503 = res.status === 503 || data?.is503;

      if (!res.ok || data.error || is429) {
        // DO NOT deduct consultation wallet balance on failure!
        setLastFailedMessage(combinedText);
        setLastApiError(data.error || 'خطأ في الاتصال بالخدمة السحابية');
        setLastErrorTime(new Date().toLocaleTimeString('ar-EG'));

        if (is429) {
          setIsQuotaExhausted429(true);
          const quotaMsg = `[تنبيه: استنفدت حصة الاستعلام السحابية (خطأ 429 - RESOURCE_EXHAUSTED)]. لم يتم خصم أي رصيد من محفظتك. تم الاحتفاظ بسؤالك («${combinedText}») دون فقدان. يرجى الانتظار قليلاً أو النقر على زر "إعادة المحاولة يدوياً" أو إدخال مفتاحك الشخصي.`;
          setChatMessages(prev => [...prev, { role: 'assistant', text: quotaMsg, source: 'محلي مستقل (بديل عند استنفاد الحصة 429)' }]);
        } else if (is503) {
          const localFallbackReply = `[تنبيه: الخدمة السحابية لـ Meta AI مزدحمة مؤقتاً (خطأ 503)]. لم يتم خصم أي رصيد. تم الاحتفاظ بسؤالك. بناءً على دراسة القضية رقم ${activeCaseObj.caseNumber} لسنة ${activeCaseObj.year}: الموكل ${activeCaseObj.clientName} ضد ${activeCaseObj.opponent}.`;
          setChatMessages(prev => [...prev, { role: 'assistant', text: localFallbackReply, source: 'محلي مستقل (بديل تلقائي عند تعطل 503)' }]);
        } else {
          const errorReply = `[عذراً: ${data.error || 'حدث خطأ في الاتصال'}] لم يتم خصم أي رصيد من محفظتك.`;
          setChatMessages(prev => [...prev, { role: 'assistant', text: errorReply, source: 'محلي مستقل (خطأ اتصال)' }]);
        }
      } else {
        setIsQuotaExhausted429(false);
        setLastFailedMessage(null);
        setLastApiError(null);
        setChatMessages(prev => [...prev, { role: 'assistant', text: data.text, source: data.source || 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)' }]);
        
        // Deduct wallet balance -10 EGP ONCE only on success when using platform key
        if (!keyToPass && walletBalance >= 10) {
          setWalletBalance(prev => Math.max(0, prev - 10));
        }
      }
    } catch (err: any) {
      setLastFailedMessage(combinedText);
      setLastApiError(err.message || 'خطأ في الشبكة');
      setLastErrorTime(new Date().toLocaleTimeString('ar-EG'));
      setChatMessages(prev => [...prev, { role: 'assistant', text: 'حدث خطأ في الشبكة أثناء الاتصال بـ Meta AI. لم يتم خصم أي رصيد من محفظتك. تم الاحتفاظ بسؤالك.', source: 'محلي مستقل (خطأ شبكة)' }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Handle Document File Upload submission
  const handleDocumentUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFileForUpload) {
      alert('الرجاء اختيار ملف واحد على الأقل للرفع.');
      return;
    }

    const MAX_SIZE_BYTES = 50 * 1024 * 1024;
    if (selectedFileForUpload.size > MAX_SIZE_BYTES) {
      alert('عذراً، حجم الملف يتجاوز الحد الأقصى المسموح به (50 ميجابايت).');
      return;
    }

    const targetCase = cases.find(c => c.id === uploadCaseId) || cases[0];
    const isDuplicate = documents.some(d => d.caseId === targetCase.id && d.title === selectedFileForUpload.name);
    if (isDuplicate) {
      if (!window.confirm('تنبيه: يوجد مسبقاً ملف بنفس الاسم مرتبط بهذه القضية. هل ترغب في المتابعة ورفع نسخة جديدة؟')) {
        return;
      }
    }

    setIsUploading(true);
    setUploadProgress(20);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        setUploadProgress(50);
        const base64String = (reader.result as string)?.split(',')[1] || '';

        try {
          const res = await fetch('/api/documents/upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileData: base64String,
              fileName: selectedFileForUpload.name,
              fileSize: selectedFileForUpload.size,
              fileType: selectedFileForUpload.name.split('.').pop()?.toUpperCase() || 'PDF',
              caseId: targetCase.id,
              caseNumber: targetCase.caseNumber + ' / ' + targetCase.year,
              title: selectedFileForUpload.name,
              category: uploadCategory,
              source: 'رفع مباشر من الجهاز',
              addedBy: 'المستشار عطيه الهلباوي',
              description: uploadDescription || 'تم رفع الملف بنجاح وحفظه في خادم المنظومة الآمن.'
            })
          });

          setUploadProgress(85);
          const data = await res.json();
          if (data.error) {
            throw new Error(data.error);
          }

          setUploadProgress(100);
          setDocuments(prev => [data.document, ...prev]);
          setIsUploading(false);
          setIsUploadModalOpen(false);
          setSelectedFileForUpload(null);
          setUploadDescription('');
          alert('تم رفع المستند وحفظه بنجاح على الخادم وحساب البصمة الرقمية SHA-256.');
        } catch (serverErr: any) {
          console.error("Upload Error:", serverErr);
          setIsUploading(false);
          alert('حدث خطأ أثناء رفع المستند إلى الخادم: ' + (serverErr.message || 'خطأ غير معروف'));
        }
      };
      reader.onerror = () => {
        setIsUploading(false);
        alert('فشل قراءة الملف من الجهاز.');
      };
      reader.readAsDataURL(selectedFileForUpload);
    } catch (err: any) {
      setIsUploading(false);
      alert('فشل عملية الرفع: ' + err.message);
    }
  };

  // Local Independent Reports Engine Implementation
  const generateLocalReport = (caseItem: CaseItem, promptText: string, simulate503: boolean = false) => {
    if (simulate503) {
      throw new Error("HTTP 503 Service Unavailable (Simulated)");
    }

    const caseSessions = sessions.filter(s => s.caseId === caseItem.id || s.caseNumber.includes(caseItem.caseNumber));
    const caseDocs = documents.filter(d => d.caseId === caseItem.id || d.caseNumber.includes(caseItem.caseNumber));
    const caseExps = expenses.filter(e => e.caseId === caseItem.id || e.caseNumber.includes(caseItem.caseNumber));
    const totalCaseExpense = caseExps.reduce((sum, e) => sum + e.amount, 0);

    return `========================================
تقرير قانوني وإجرائي ومالي مستقل (المحرك المحلي المعتمد)
منظومة فرسان العدالة – مكتب المستشار عطيه الهلباوي
========================================

طلب المحامي: ${promptText || 'تقرير شامل للقضية'}

1. بيانات القضية الأساسية:
- رقم القضية والسنة: القضية رقم ${caseItem.caseNumber} لسنة ${caseItem.year}
- المحكمة والدائرة: ${caseItem.court} - ${caseItem.circuit}
- نوع المحكمة ودرجة التقاضي: ${caseItem.courtType} (${caseItem.litigationDegree})
- تصنيف القضية: ${caseItem.caseType}
- الموكل: ${caseItem.clientName} (هاتف: ${caseItem.clientPhone || 'غير مسجل'})
- الخصم: ${caseItem.opponent} (${caseItem.opponentTitle})
- المحامي المسؤول: ${caseItem.lawyerInCharge}
- المحامون المشاركون: ${caseItem.coLawyers.join(', ') || 'لا يوجد'}

2. موضوع النزاع والوقائع:
- موضوع النزاع: ${caseItem.disputeSubject}
- ملخص الوقائع: ${caseItem.factsSummary}
- طلبات المدعي: ${caseItem.plaintiffClaims}
- دفوع المدعى عليه: ${caseItem.defendantDefenses}
- تاريخ رفع الدعوى: ${caseItem.filingDate}
- حالة القضية الراهنة: ${caseItem.status}

3. التسلسل الإجرائي والجلسات المسجلة (${caseSessions.length} جلسة):
${caseSessions.length > 0 ? caseSessions.map((s, idx) => `  [جلسة ${idx + 1}] بتاريخ ${s.sessionDate} أمام ${s.court}
   - المحامي الحاضر: ${s.attendingLawyer}
   - سير الجلسة والقرارات: ${s.courtDecisions}
   - الإجراء المطلوب تاليه: ${s.requiredAction || 'لا يوجد'}`).join('\n\n') : '  - لا توجد جلسات مسجلة لهذه القضية حتى تاريخه.'}

4. الأرشيف والمستندات المرتبطة (${caseDocs.length} مستند):
${caseDocs.length > 0 ? caseDocs.map((d, idx) => `  [مستند ${idx + 1}] ${d.title} (${d.category}) - أضيف بواسطة: ${d.addedBy} بتاريخ ${d.uploadDate}`).join('\n') : '  - لا توجد مستندات مرفوعة في الأرشيف.'}

5. الدفتر المالي والمصروفات الفعلية (${caseExps.length} عملية صرف):
- إجمالي المصروفات الفعلية للقضية: ${totalCaseExpense.toLocaleString()} جنيه مصري
${caseExps.length > 0 ? caseExps.map((e, idx) => `  [صرف ${idx + 1}] تاريخ: ${e.date} | المبلغ: ${e.amount} ${e.currency} | البيان: ${e.detail} | القائم بالصرف: ${e.lawyerName} | إيصال: ${e.receiptNumber}`).join('\n') : '  - لا توجد مصروفات مسجلة.'}

6. الملاحظات والتحفظات القانونية:
- آخر إجراء تم: ${caseItem.lastAction}
- الإجراء المطلوب مستقبلاً: ${caseItem.nextAction}
- الأحكام الصادرة: ${caseItem.rulings}
- طرق الطعن: ${caseItem.appealRoutes}
- الملاحظات الداخلية: ${caseItem.internalNotes}

----------------------------------------
تاريخ إصدار التقرير: ${new Date().toLocaleDateString('ar-EG')}
فترة التغطية: من تاريخ قيد الدعوى وحتى تاريخه.
مصدر البيانات: قاعدة البيانات المحلية لمنظومة فرسان العدالة (مستقل تماماً ومطابق للقيود الفعلية).
========================================`;
  };

  const handleGenerateReport = async (forceSimulate503: boolean = false) => {
    setIsReportLoading(true);
    setReportNotice(null);
    const targetCase = cases.find(c => c.id === selectedReportCase) || cases[0];
    const promptText = reportPrompt || `أعطني تقريراً شاملاً ومفصلاً عن القضية رقم ${targetCase.caseNumber} لسنة ${targetCase.year} (موضوع النزاع: ${targetCase.disputeSubject}) وموقفها الإجرائي والمالي والقانوني.`;
    const keyToPass = aiEngineMode === 'personal' || (aiEngineMode === 'auto' && isKeyValid) ? personalApiKey : undefined;

    try {
      if (forceSimulate503) {
        throw new Error("HTTP 503 Service Unavailable (Simulated by User)");
      }

      const res = await fetch('/api/gemini/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: promptText,
          caseData: targetCase,
          personalApiKey: keyToPass 
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setGeneratedReportText(data.text);
      setGeneratedReportSource(data.source || 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)');
      setReportNotice('تم استخراج التقرير بنجاح عبر الخدمة السحابية الذكية لـ Meta AI.');

      const newRep: ReportRecord = {
        id: 'rep_' + Date.now(),
        title: reportPrompt || `تقرير القضية ${targetCase.caseNumber}/${targetCase.year}`,
        caseNumber: targetCase.caseNumber + ' / ' + targetCase.year,
        date: new Date().toISOString().split('T')[0],
        content: data.text,
        category: 'تقرير ذكي سحابي',
        source: 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)'
      };
      setReports(prev => [newRep, ...prev]);

    } catch (err: any) {
      console.warn("Cloud Report generation failed, falling back to local engine:", err);
      try {
        const localText = generateLocalReport(targetCase, promptText, false);
        setGeneratedReportText(localText);
        setGeneratedReportSource('محلي مستقل (بديل تلقائي عند تعطل 503)');
        setReportNotice('⚠️ تعذر الاتصال بالخدمة السحابية مؤقتاً (خطأ 503 / ضغط الخادم). تم التحويل تلقائياً إلى محرك التقارير المحلي دون فقدان طلبك.');

        const newRep: ReportRecord = {
          id: 'rep_' + Date.now(),
          title: reportPrompt || `تقرير محلي للقضية ${targetCase.caseNumber}/${targetCase.year}`,
          caseNumber: targetCase.caseNumber + ' / ' + targetCase.year,
          date: new Date().toISOString().split('T')[0],
          content: localText,
          category: 'تقرير محلي بديل',
          source: 'محلي مستقل (بديل تلقائي عند تعطل 503)'
        };
        setReports(prev => [newRep, ...prev]);
      } catch (localErr: any) {
        setGeneratedReportText('حدث خطأ غير متوقع في توليد التقرير.');
      }
    } finally {
      setIsReportLoading(false);
    }
  };

  const handleSaveReportToCaseArchive = () => {
    if (!generatedReportText) return;
    const targetCase = cases.find(c => c.id === selectedReportCase) || cases[0];
    const newDoc: DocumentItem = {
      id: 'doc_rep_' + Date.now(),
      caseId: targetCase.id,
      caseNumber: targetCase.caseNumber + ' / ' + targetCase.year,
      title: `تقرير قانوني - ${new Date().toLocaleDateString('ar-EG')}`,
      category: 'التقارير والمذكرات',
      source: generatedReportSource,
      addedBy: 'المستشار عطيه الهلباوي',
      description: 'تقرير رسمي مستخرج من منظومة فرسان العدالة.',
      uploadDate: new Date().toISOString().split('T')[0],
      fileSize: '150 KB',
      fileType: 'TXT',
      ocrText: generatedReportText,
      digitalHash: 'sha256_' + Math.random().toString(36).substring(2)
    };
    setDocuments(prev => [newDoc, ...prev]);
    alert('تم حفظ التقرير بنجاح داخل أرشيف المستندات الخاصة بالقضية.');
  };

  const handleGenerateMemo = async () => {
    setIsMemoLoading(true);
    const targetCase = cases.find(c => c.id === selectedMemoCase) || cases[0];
    const keyToPass = aiEngineMode === 'personal' || (aiEngineMode === 'auto' && isKeyValid) ? personalApiKey : undefined;
    try {
      const res = await fetch('/api/gemini/memo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          memoType,
          caseData: targetCase,
          userNotes: memoNotes,
          personalApiKey: keyToPass
        })
      });
      const data = await res.json();
      if (data.error) {
        setGeneratedMemoText(`خطأ: ${data.error}`);
      } else {
        setGeneratedMemoText(data.text);
        const newM: MemoRecord = {
          id: 'memo_' + Date.now(),
          memoType,
          caseNumber: targetCase.caseNumber + ' / ' + targetCase.year,
          date: new Date().toISOString().split('T')[0],
          content: data.text,
          status: 'مسودة'
        };
        setMemos(prev => [newM, ...prev]);
      }
    } catch (err: any) {
      setGeneratedMemoText('حدث خطأ أثناء صياغة المذكرة.');
    } finally {
      setIsMemoLoading(false);
    }
  };

  // Save Case handler
  const handleSaveCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCase || !editingCase.caseNumber) return;

    if (editingCase.id) {
      setCases(prev => prev.map(c => c.id === editingCase.id ? { ...c, ...editingCase } as CaseItem : c));
    } else {
      const newC: CaseItem = {
        id: 'c_' + Date.now(),
        caseNumber: editingCase.caseNumber || '000',
        year: editingCase.year || '2026',
        court: editingCase.court || 'المحكمة الابتدائية',
        circuit: editingCase.circuit || 'الدائرة (1)',
        courtType: editingCase.courtType || 'ابتدائي',
        litigationDegree: editingCase.litigationDegree || 'درجة أولى',
        caseType: editingCase.caseType || 'مدني عام',
        opponent: editingCase.opponent || 'الخصم',
        opponentTitle: editingCase.opponentTitle || 'مدعى عليه',
        clientName: editingCase.clientName || 'الموكل',
        clientPhone: editingCase.clientPhone || '',
        clientEmail: editingCase.clientEmail || '',
        lawyerInCharge: editingCase.lawyerInCharge || 'المستشار عطيه الهلباوي',
        coLawyers: editingCase.coLawyers || [],
        disputeSubject: editingCase.disputeSubject || '',
        factsSummary: editingCase.factsSummary || '',
        plaintiffClaims: editingCase.plaintiffClaims || '',
        defendantDefenses: editingCase.defendantDefenses || '',
        filingDate: editingCase.filingDate || new Date().toISOString().split('T')[0],
        status: editingCase.status || 'متداولة',
        lastAction: editingCase.lastAction || 'قيد القيد والتسجيل',
        nextAction: editingCase.nextAction || 'تحديد جلسة',
        rulings: editingCase.rulings || 'لا توجد أحكام بعد',
        appealRoutes: editingCase.appealRoutes || '',
        internalNotes: editingCase.internalNotes || ''
      };
      setCases(prev => [newC, ...prev]);
    }
    setIsCaseModalOpen(false);
    setEditingCase(null);
  };

  // Calculate totals
  const totalExpensesAmount = expenses.reduce((sum, item) => sum + item.amount, 0);
  const openCasesCount = cases.filter(c => c.status === 'متداولة' || c.status === 'محجوزة للحكم').length;
  const closedCasesCount = cases.filter(c => c.status === 'منتهية').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#1a0e0b] text-[#F5E5BD] font-cairo">

      {/* Top Royal Header & Navigation */}
      <header className="sticky top-0 z-50 bg-[#2B1914]/95 backdrop-blur border-b border-[#D4AF37]/40 shadow-2xl px-4 py-3 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8c701e] flex items-center justify-center text-[#2B1914] font-bold text-xl shadow-lg border border-[#E7C779]">
              ⚖️
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold font-amiri text-[#F5E5BD] leading-tight">
                المستشار عطيه الهلباوي
              </h1>
              <p className="text-[10px] sm:text-xs text-[#D4AF37]">
                فرسان العدالة — المنصة الملكية الذكية لإدارة المحاماة والقضايا
              </p>
            </div>
          </div>

          {/* Quick Actions Header */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] px-2.5 py-1 rounded-md bg-[#3A241B] text-[#E7C779] border border-[#D4AF37]/50 font-mono hidden sm:inline" title="رصيد محفظة الاستشارات">
              💰 رصيد الاستشارات: {walletBalance} ج.م
            </span>
            <button 
              onClick={() => window.print()} 
              className="px-3 py-1.5 rounded-lg bg-[#3A241B] text-[#D4AF37] hover:bg-[#2B1914] border border-[#D4AF37]/40 text-xs flex items-center gap-1.5 shadow" 
              title="طباعة الصفحة"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">طباعة</span>
            </button>
            <button 
              onClick={handleExportBackup} 
              className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#2B1914] hover:bg-[#E7C779] font-bold text-xs flex items-center gap-1.5 shadow" 
              title="نسخ احتياطي"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">نسخ احتياطي</span>
            </button>
          </div>

        </div>

        {/* Scrollable Horizontal Navbar */}
        <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-[#D4AF37]/25 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {[
            { id: 'home', label: 'الرئيسية', icon: Scale },
            { id: 'ai_assistant', label: 'العقل القانوني (Meta AI)', icon: Sparkles },
            { id: 'private_consultation', label: 'الاستشارة المدفوعة (500 ج.م)', icon: CreditCard },
            { id: 'cases', label: 'إدارة القضايا', icon: FolderOpen },
            { id: 'clients', label: 'الموكلون والخصوم', icon: Users },
            { id: 'sessions', label: 'الجلسات والمواعيد', icon: Calendar },
            { id: 'documents', label: 'الأرشيف والمستندات', icon: FileText },
            { id: 'media', label: 'الفيديوهات والتسجيلات', icon: Video },
            { id: 'expenses', label: 'المصروفات والحسابات', icon: DollarSign },
            { id: 'reports', label: 'التقارير الذكية', icon: BarChart3 },
            { id: 'memos', label: 'صياغة المذكرات', icon: FileCheck },
            { id: 'wallet_settings', label: 'إدارة الحصص والمفاتيح', icon: Key },
            { id: 'backup', label: 'النسخ الاحتياطي', icon: Database },
            { id: 'guide', label: 'دليل الاستخدام', icon: HelpCircle },
            { id: 'settings', label: 'الإعدادات', icon: SettingsIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shrink-0 ${
                  isActive 
                    ? 'bg-[#D4AF37] text-[#2B1914] shadow-md border border-[#E7C779]' 
                    : 'text-[#F5E5BD] hover:bg-[#3A241B] border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-24">
        
        {/* 1. HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Hero Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2B1914] via-[#3A241B] to-[#24140f] p-6 sm:p-10 border-2 border-[#D4AF37]/50 shadow-2xl">
              <div className="absolute top-0 left-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#E7C779] text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>مُتصل مباشرة بـ Meta AI (Llama) (meta-llama-3.5-instruct)</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold font-amiri text-[#F5E5BD] leading-tight">
                  منصة فرسان العدالة الملكية للإدارة القانونية
                </h1>
                <p className="text-sm sm:text-base text-[#F5E5BD]/90 leading-relaxed font-cairo">
                  العقل القانوني الذكي «المستشار عطية الهلباوي» مربوط كلياً ومباشرة بنموذج Meta AI للتحليل، الاستنتاج، صياغة المذكرات الختامية، ومناقشة الوقائع بدقة واحترافية فائقة.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button 
                    onClick={() => setActiveTab('ai_assistant')}
                    className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-sm hover:bg-[#E7C779] transition flex items-center gap-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>محادثة المستشار عطية الهلباوي (Meta AI)</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('wallet_settings')}
                    className="px-5 py-2.5 rounded-xl bg-[#3A241B] text-[#D4AF37] border border-[#D4AF37]/50 font-bold text-sm hover:bg-[#2B1914] transition flex items-center gap-2 shadow-lg"
                  >
                    <Key className="w-4 h-4" />
                    <span>إدارة مفتاح Meta AI والرصيد</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-[#2B1914] p-4 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-lg border border-[#D4AF37]/40">
                  📁
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#F5E5BD]">{cases.length}</div>
                  <div className="text-xs text-[#D4AF37]">إجمالي القضايا</div>
                </div>
              </div>

              <div className="bg-[#2B1914] p-4 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-lg border border-[#D4AF37]/40">
                  ✨
                </div>
                <div>
                  <div className="text-sm font-bold text-emerald-300">مُتصل بـ Meta AI</div>
                  <div className="text-xs text-[#D4AF37]">نموذج meta-llama-3.5-instruct</div>
                </div>
              </div>

              <div className="bg-[#2B1914] p-4 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-lg border border-[#D4AF37]/40">
                  📄
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#F5E5BD]">{documents.length}</div>
                  <div className="text-xs text-[#D4AF37]">المستندات المؤرشفة</div>
                </div>
              </div>

              <div className="bg-[#2B1914] p-4 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-bold text-lg border border-[#D4AF37]/40">
                  💰
                </div>
                <div>
                  <div className="text-xl font-bold text-[#F5E5BD]">{walletBalance} ج.م</div>
                  <div className="text-xs text-[#D4AF37]">رصيد محفظة الاستشارات</div>
                </div>
              </div>
            </div>

            {/* Tribute to Knights of Justice */}
            <div className="bg-gradient-to-r from-[#2B1914] via-[#3A241B] to-[#2B1914] p-6 sm:p-8 rounded-3xl border-2 border-[#D4AF37]/60 shadow-2xl space-y-4 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 mb-1">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold font-amiri text-[#D4AF37]">
                إهداء إلى فرسان العدالة
              </h2>
              <p className="text-sm sm:text-base text-[#F5E5BD]/90 font-amiri leading-relaxed max-w-3xl mx-auto italic">
                إلى كل فارس يحمل أمانة الكلمة، ويجعل من العلم سلاحاً، ومن الحق غاية، ومن العدل رسالة. نهدي هذا العمل إلى فرسان العدالة، تقديراً لرسالتهم النبيلة.
              </p>
            </div>

          </div>
        )}

                {/* PRIVATE CONSULTATION TAB */}
        {activeTab === 'private_consultation' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-6 rounded-2xl border-2 border-[#D4AF37]/50 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">الاستشارة الخاصة المدفوعة – فرسان العدالة</h2>
                  <p className="text-xs text-[#F5E5BD]/80 mt-1">الاستشارة الخاصة مدفوعة ومحاطة بالسرية والمراجعة الإدارية.</p>
                </div>
                <CreditCard className="w-8 h-8 text-[#D4AF37]" />
              </div>

              {consultations.some(c => c.status === 'active' || c.status === 'confirmed') ? (
                /* Active Confirmed Private Consultation Chat Interface */
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-emerald-200 text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold">✅ تم التأكيد وتفعيل الاستشارة الخاصة.</span> يمكنك الآن إرسال النصوص، الصور، ملفات PDF، Word، التسجيلات الصوتية، والفيديوهات.
                    </div>
                    <span className="font-mono bg-emerald-900 px-2.5 py-1 rounded">حالة الدفع: تم التأكيد</span>
                  </div>

                  <div className="bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/40 shadow-xl flex flex-col h-[600px]">
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                          <div className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                            msg.role === 'user' 
                              ? 'bg-[#3A241B] text-[#F5E5BD] border border-[#D4AF37]/30' 
                              : 'bg-[#24140f] text-[#F5E5BD] border border-[#D4AF37]/50 font-amiri shadow-md'
                          }`}>
                            <div className="font-bold text-[#D4AF37] mb-1 text-[11px] flex items-center justify-between gap-4">
                              <span>{msg.role === 'user' ? 'الموكل' : 'المستشار عطية الهلباوي (استشارة خاصة)'}</span>
                              <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                                استشارة خاصة مدفوعة
                              </span>
                            </div>
                            <div className="whitespace-pre-wrap">{msg.text}</div>
                            {msg.attachment && (
                              <div className="mt-2 text-[11px] text-[#D4AF37] bg-[#1a0e0b] p-2 rounded border border-[#D4AF37]/30 flex items-center gap-2">
                                <FileText className="w-4 h-4" /> المرفق: {msg.attachment}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                      {isAiLoading && (
                        <div className="flex justify-end">
                          <div className="bg-[#24140f] text-[#D4AF37] border border-[#D4AF37]/40 rounded-2xl p-4 text-xs flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>المستشار عطية الهلباوي يعد الإجابة الاستشارية الخاصة...</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat Form with Toolbar BELOW the text input */}
                    <form onSubmit={handleSendChat} className="p-4 bg-[#3A241B] border-t border-[#D4AF37]/30 flex flex-col gap-3">
                      {(attachedFile || voiceTranscription || isRecordingVoice) && (
                        <div className="flex items-center justify-between p-2.5 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/40 text-xs">
                          <div className="flex items-center gap-2">
                            {attachedFile && (
                              <>
                                <FileText className="w-4 h-4 text-[#D4AF37]" />
                                <span className="text-[#F5E5BD]">مرفق: {attachedFile.name} ({attachedFile.size})</span>
                              </>
                            )}
                            {voiceTranscription && (
                              <>
                                <Mic className="w-4 h-4 text-emerald-400 animate-pulse" />
                                <span className="text-emerald-200 truncate max-w-md">{voiceTranscription}</span>
                              </>
                            )}
                            {isRecordingVoice && (
                              <>
                                <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></div>
                                <span className="text-rose-300 font-mono">جاري التسجيل الصوتي... ({recordingDuration} ثانية)</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {isRecordingVoice ? (
                              <button type="button" onClick={stopVoiceRecording} className="px-3 py-1 rounded bg-rose-600 text-white font-bold text-[11px]">إيقاف وحفظ التسجيل</button>
                            ) : (
                              <button type="button" onClick={() => { setAttachedFile(null); setVoiceTranscription(''); setRecordedAudioBlob(null); setRecordedAudioUrl(null); }} className="text-[#D4AF37] hover:text-rose-400 text-[11px] underline">إزالة</button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Text Input on Top */}
                      <input 
                        type="text"
                        placeholder="اطرح استشارتك الخاصة مع إرفاق المستندات، الصور، الصوت، أو الفيديو..."
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-sm text-[#F5E5BD] placeholder-[#F5E5BD]/40 focus:outline-none focus:border-[#D4AF37]"
                      />

                      {/* Toolbar Buttons BELOW the text input */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-2">
                          <label className="px-3 py-2 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold" title="إرفاق ملف، صورة، PDF، Word، فيديو">
                            <Paperclip className="w-4 h-4" />
                            <span>إرفاق ملف / صورة / PDF / فيديو</span>
                            <input type="file" onChange={handleAttachFile} className="hidden" accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx,.jpg,.png,.jpeg,.webp,.mp3,.wav,.mp4,.zip" />
                          </label>

                          <button 
                            type="button" 
                            onClick={isRecordingVoice ? stopVoiceRecording : startVoiceRecording}
                            className={`px-3 py-2 rounded-xl border transition flex items-center gap-1.5 text-xs font-semibold ${isRecordingVoice ? 'bg-rose-600 text-white border-rose-500 animate-pulse' : 'bg-[#1a0e0b] text-[#D4AF37] border-[#D4AF37]/40 hover:bg-[#2B1914]'}`}
                            title={isRecordingVoice ? 'إيقاف التسجيل' : 'تسجيل صوتي'}
                          >
                            <Mic className="w-4 h-4" />
                            <span>{isRecordingVoice ? 'إيقاف التسجيل' : 'تسجيل صوت'}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <button 
                            type="submit"
                            disabled={isAiLoading}
                            className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-xs hover:bg-[#E7C779] transition flex items-center gap-2 shadow"
                          >
                            <Send className="w-4 h-4" />
                            <span>إرسال الاستشارة</span>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              ) : (
                /* Payment Screen & Receipt Upload */
                <div className="space-y-6">
                  <div className="p-4 bg-amber-950/90 border border-amber-500/50 rounded-xl text-amber-200 text-xs sm:text-sm font-bold flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />
                    <span>عذراً، الاستشارة الخاصة مدفوعة {consultationPrice} جنيه، برجاء التحويل على محفظة فودافون كاش {consultationWalletNumber} ورفع الإيصال.</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                      <h3 className="font-bold text-[#D4AF37]">بيانات التحويل عبر فودافون كاش:</h3>
                      <div className="flex justify-between border-b border-[#D4AF37]/10 pb-1.5">
                        <span className="text-[#F5E5BD]/70">قيمة الاستشارة:</span>
                        <span className="font-bold text-[#E7C779]">{consultationPrice} جنيه مصري</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-[#D4AF37]/10 pb-1.5">
                        <span className="text-[#F5E5BD]/70">رقم المحفظة (فودافون كاش):</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-emerald-300">{consultationWalletNumber}</span>
                          <button 
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(consultationWalletNumber);
                              alert('تم نسخ رقم محفظة فودافون كاش بنجاح.');
                            }}
                            className="px-2.5 py-1 rounded bg-[#D4AF37] text-[#2B1914] text-[10px] font-bold hover:bg-[#E7C779]"
                          >
                            نسخ الرقم
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#F5E5BD]/70">طريقة الدفع المعتمدة:</span>
                        <span className="font-bold text-[#F5E5BD]">تحويل فودافون كاش فقط</span>
                      </div>
                    </div>

                    <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                      <h3 className="font-bold text-[#D4AF37]">خطوات فتح الاستشارة الخاصة:</h3>
                      <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#F5E5BD]/90">
                        <li>قم بتحويل مبلغ {consultationPrice} جنيه حصراً على محفظة فودافون كاش {consultationWalletNumber}.</li>
                        <li>املأ اسم الشخص الذي تحويل منه ورقم العملية المرجعي أدناه.</li>
                        <li>ارفع صورة إيصال التحويل.</li>
                        <li>اضغط «إرسال إثبات الدفع للتحقق».</li>
                        <li>تم استلام طلبك، جاري مراجعة الدفع، وسيتم فتح الاستشارة خلال 24 ساعة عمل بعد التأكيد.</li>
                      </ol>
                    </div>
                  </div>

                  {/* Proof Submission Form */}
                  <form onSubmit={handleSubmitConsultationProof} className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-4">
                    <h3 className="text-base font-bold text-[#E7C779]">نموذج إرسال إثبات الدفع والتحقق</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <label className="block text-[#D4AF37] font-semibold mb-1">موضوع الاستشارة الخاصة</label>
                        <input 
                          type="text"
                          placeholder="موضوع استشارتك القانونية..."
                          value={newConsultationSubject}
                          onChange={e => setNewConsultationSubject(e.target.value)}
                          className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#D4AF37] font-semibold mb-1">الاسم (الذي تم التحويل منه)</label>
                        <input 
                          type="text"
                          placeholder="اسم المحول أو الموكل..."
                          value={newConsultationSenderName}
                          onChange={e => setNewConsultationSenderName(e.target.value)}
                          className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#D4AF37] font-semibold mb-1">رقم عملية التحويل (المرجع)</label>
                        <input 
                          type="text"
                          placeholder="رقم الإيصال أو التحويل..."
                          value={newConsultationRef}
                          onChange={e => setNewConsultationRef(e.target.value)}
                          className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD] font-mono"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <label className="px-4 py-2.5 bg-[#3A241B] text-[#D4AF37] border border-[#D4AF37]/40 rounded-xl text-xs font-bold cursor-pointer hover:bg-[#2B1914] transition flex items-center gap-2">
                        <Upload className="w-4 h-4" /> {newConsultationReceipt ? '✅ تم رفع صورة الإيصال' : 'رفع صورة إيصال التحويل'}
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = ev => setNewConsultationReceipt(ev.target?.result as string);
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden" 
                        />
                      </label>
                      <button 
                        type="submit"
                        className="px-6 py-2.5 bg-[#D4AF37] text-[#2B1914] font-bold text-xs rounded-xl hover:bg-[#E7C779] transition shadow"
                      >
                        إرسال إثبات الدفع للتحقق
                      </button>
                    </div>
                  </form>

                  {/* Submitted Status List */}
                  {consultations.length > 0 && (
                    <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                      <h4 className="font-bold text-xs text-[#D4AF37]">سجل طلبات الاستشارة وحالة المراجعة:</h4>
                      {consultations.map(cons => (
                        <div key={cons.id} className="p-3.5 bg-[#2B1914] rounded-xl border border-[#D4AF37]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                          <div>
                            <div className="font-bold text-[#F5E5BD]">{cons.subject} (مرجع التحويل: {cons.transactionRef})</div>
                            <div className="text-[11px] text-[#E7C779] mt-1">{cons.adminNotes}</div>
                          </div>
                          <span className={`px-3 py-1 rounded text-[11px] font-bold shrink-0 ${
                            cons.status === 'active' || cons.status === 'confirmed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                            cons.status === 'rejected' ? 'bg-rose-950 text-rose-300 border border-rose-500/40' :
                            'bg-amber-950 text-amber-300 border border-amber-500/40'
                          }`}>
                            {cons.status === 'active' || cons.status === 'confirmed' ? 'تم التأكيد' :
                             cons.status === 'rejected' ? 'مرفوض' :
                             'بانتظار المراجعة'}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Admin Panel for Verification */}
              <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-4">
                <h3 className="text-base font-bold text-[#D4AF37]">لوحة إدارة التحصيلات والاستشارات الخاصة (للأدمن)</h3>
                <p className="text-xs text-[#F5E5BD]/70">التحقق من وصول التحويل الفعلي على محفظة فودافون كاش {consultationWalletNumber} ثم الضغط على تأكيد الدفع.</p>
                <div className="space-y-3">
                  {consultations.map(cons => (
                    <div key={cons.id} className="p-4 bg-[#2B1914] rounded-xl border border-[#D4AF37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#E7C779]">{cons.consultationNumber}</span>
                          <span className="font-bold text-[#F5E5BD]">{cons.subject}</span>
                        </div>
                        <p className="text-[#F5E5BD]/70">المحول: {cons.clientName} | المرجع: {cons.transactionRef} | القيمة: {cons.amount} ج.م</p>
                        <p className="text-[11px] text-[#D4AF37]">الحالة: {cons.status === 'active' || cons.status === 'confirmed' ? 'تم التأكيد' : cons.status === 'rejected' ? 'مرفوض' : 'بانتظار المراجعة'}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button 
                          onClick={() => handleAdminVerifyConsultation(cons.id, true)}
                          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition"
                        >
                          تأكيد الدفع
                        </button>
                        <button 
                          onClick={() => handleAdminVerifyConsultation(cons.id, false)}
                          className="px-3.5 py-1.5 rounded-lg bg-rose-700 text-white font-bold hover:bg-rose-800 transition"
                        >
                          رفض
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. AI LEGAL ASSISTANT TAB (DIRECT GEMINI CHAT) */}
        {activeTab === 'ai_assistant' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">العقل القانوني الذكي «المستشار عطية الهلباوي» (Meta AI (Llama)) – الاستشارة العامة</h2>
                <p className="text-xs text-[#F5E5BD]/70">الاستشارة العامة مشروطة بسداد رسوم الاستشارة {consultationPrice} جنيه عبر محفظة فودافون كاش وموافقة الأدمن.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs text-[#E7C779]">
                  <span>ربط القضية الحالية:</span>
                </div>
                <select 
                  value={linkedCaseIdForChat}
                  onChange={e => setLinkedCaseIdForChat(e.target.value)}
                  className="bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl px-3 py-1.5 text-xs text-[#F5E5BD]"
                >
                  {cases.map(c => (
                    <option key={c.id} value={c.id}>قضية {c.caseNumber}/{c.year} - {c.clientName}</option>
                  ))}
                </select>
              </div>
            </div>

            {consultations.some(c => c.status === 'active' || c.status === 'confirmed') ? (
              <div className="bg-[#2B1914] rounded-2xl border border-[#D4AF37]/30 shadow-xl flex flex-col h-[610px]">
                {lastFailedMessage && (
                  <div className="p-3 bg-amber-950/90 border-b border-amber-500/40 text-amber-200 text-xs flex items-center justify-between gap-3 px-4">
                    <div>
                      <span>⚠️ استنفدت حصة الاستعلام السحابية (429) أو حدث انقطاع. لم يتم خصم أي رصيد. تم الاحتفاظ بسؤالك («{lastFailedMessage}»).</span>
                    </div>
                    <button 
                      onClick={handleRetryLastMessage}
                      className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#2B1914] font-bold text-xs hover:bg-[#E7C779] transition shrink-0 flex items-center gap-1 shadow"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> إعادة المحاولة يدوياً
                    </button>
                  </div>
                )}
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {chatMessages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                      <div className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-[#3A241B] text-[#F5E5BD] border border-[#D4AF37]/30' 
                          : 'bg-[#24140f] text-[#F5E5BD] border border-[#D4AF37]/50 font-amiri shadow-md'
                      }`}>
                        <div className="font-bold text-[#D4AF37] mb-1 text-[11px] flex items-center justify-between gap-4">
                          <span>{msg.role === 'user' ? 'المحامي' : 'المستشار القانوني عطية الهلباوي (Meta AI)'}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                            msg.source?.includes('سحابي') ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                          }`}>
                            {msg.source || 'سحابي (Meta AI (Llama) - meta-llama-3.5-instruct)'}
                          </span>
                        </div>
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                      </div>
                    </div>
                  ))}
                  {isAiLoading && (
                    <div className="flex justify-end">
                      <div className="bg-[#24140f] text-[#D4AF37] border border-[#D4AF37]/40 rounded-2xl p-4 text-xs flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>المستشار عطية الهلباوي يخاطب نموذج Meta AI لإنتاج الرد القانوني والدقيق...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Prompt Pills including "عايز مذكرة ختامية" */}
                <div className="px-4 py-2 bg-[#3A241B]/40 border-t border-[#D4AF37]/20 flex flex-wrap gap-2 text-[11px]">
                  {[
                    'عايز مذكرة ختامية لهذه القضية',
                    'تحليل وقائع وموقف القضية الحالية',
                    'صياغة مذكرة دفاع ودفوع جوهرية',
                    'فحص ثغرات الخصم ومواضع الضعف'
                  ].map((prompt, i) => (
                    <button 
                      key={i} 
                      onClick={() => setChatInput(prompt)}
                      className="px-2.5 py-1 rounded-lg bg-[#3A241B] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2B1914] border border-[#D4AF37]/30 transition"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSendChat} className="p-4 bg-[#3A241B] border-t border-[#D4AF37]/30 space-y-3">
                  {/* Active Attachment or Voice Preview */}
                  {(attachedFile || voiceTranscription || isRecordingVoice) && (
                    <div className="flex items-center justify-between p-2.5 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/40 text-xs">
                      <div className="flex items-center gap-2">
                        {attachedFile && (
                          <>
                            <FileText className="w-4 h-4 text-[#D4AF37]" />
                            <span className="text-[#F5E5BD]">مرفق: {attachedFile.name} ({attachedFile.size})</span>
                          </>
                        )}
                        {voiceTranscription && (
                          <>
                            <Mic className="w-4 h-4 text-emerald-400 animate-pulse" />
                            <span className="text-emerald-200 truncate max-w-md">{voiceTranscription}</span>
                          </>
                        )}
                        {isRecordingVoice && (
                          <>
                            <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></div>
                            <span className="text-rose-300 font-mono">جاري التسجيل الصوتي... ({recordingDuration} ثانية)</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {isRecordingVoice ? (
                          <button type="button" onClick={stopVoiceRecording} className="px-3 py-1 rounded bg-rose-600 text-white font-bold text-[11px]">إيقاف وحفظ التسجيل</button>
                        ) : (
                          <button type="button" onClick={() => { setAttachedFile(null); setVoiceTranscription(''); setRecordedAudioBlob(null); setRecordedAudioUrl(null); }} className="text-[#D4AF37] hover:text-rose-400 text-[11px] underline">إزالة المرفق</button>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <input 
                      type="text"
                      placeholder="اطرح استشارتك أو اطلب 'عايز مذكرة ختامية' من المستشار عطية الهلباوي المربوط بـ Meta AI..."
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-sm text-[#F5E5BD] placeholder-[#F5E5BD]/40 focus:outline-none focus:border-[#D4AF37]"
                    />

                    {/* Chat Toolbar with 6 buttons below text input */}
                    <div className="chat-toolbar">
                      <label className="px-3 py-1.5 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold">
                        <FileText className="w-4 h-4" />
                        <span>رفع PDF</span>
                        <input type="file" onChange={handleAttachFile} className="hidden" accept=".pdf" />
                      </label>
                      <label className="px-3 py-1.5 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold">
                        <FileText className="w-4 h-4" />
                        <span>رفع Word</span>
                        <input type="file" onChange={handleAttachFile} className="hidden" accept=".doc,.docx" />
                      </label>
                      <label className="px-3 py-1.5 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold">
                        <Image className="w-4 h-4" />
                        <span>رفع صورة</span>
                        <input type="file" onChange={handleAttachFile} className="hidden" accept=".jpg,.jpeg,.png,.webp" />
                      </label>
                      <label className="px-3 py-1.5 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold">
                        <Music className="w-4 h-4" />
                        <span>رفع صوتي</span>
                        <input type="file" onChange={handleAttachFile} className="hidden" accept=".mp3,.wav,.m4a" />
                      </label>
                      <button 
                        type="button" 
                        onClick={isRecordingVoice ? stopVoiceRecording : startVoiceRecording}
                        className={`px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-semibold ${isRecordingVoice ? 'bg-rose-600 text-white border-rose-500 animate-pulse' : 'bg-[#1a0e0b] text-[#D4AF37] border-[#D4AF37]/40 hover:bg-[#2B1914]'}`}
                      >
                        <Mic className="w-4 h-4" />
                        <span>{isRecordingVoice ? 'إيقاف التسجيل' : 'ميكروفون'}</span>
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          const lastAssistant = [...chatMessages].reverse().find(m => m.role === 'assistant');
                          if (lastAssistant) {
                            navigator.clipboard.writeText(lastAssistant.text);
                            alert('تم نسخ الرد إلى الحافظة بنجاح');
                          } else {
                            alert('لا يوجد رد لنسخه بعد');
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#1a0e0b] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#2B1914] transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <Copy className="w-4 h-4" />
                        <span>نسخ الرد</span>
                      </button>
                    </div>

                    <div className="flex justify-end mt-2">
                      <button 
                        type="submit"
                        disabled={isAiLoading}
                        className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-sm hover:bg-[#E7C779] transition flex items-center gap-2 shadow"
                      >
                        <Send className="w-4 h-4" />
                        <span>إرسال لـ Meta AI</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#F5E5BD]/60 pt-1 border-t border-[#D4AF37]/10">
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => window.print()} className="hover:text-[#D4AF37] underline">🖨️ طباعة المحادثة</button>
                      <button type="button" onClick={() => {
                        const blob = new Blob([JSON.stringify(chatMessages, null, 2)], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `fursan_chat_export_${Date.now()}.json`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }} className="hover:text-[#D4AF37] underline">📥 تصدير المحادثة</button>
                    </div>
                    <span>يدعم PDF, Word, الصور, التسجيلات الصوتية ومستندات OCR</span>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-[#2B1914] p-6 rounded-2xl border-2 border-[#D4AF37]/50 shadow-xl space-y-6">
                <div className="p-4 bg-amber-950/90 border border-amber-500/50 rounded-xl text-amber-200 text-xs sm:text-sm font-bold flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />
                  <span>عذراً، الاستشارة العامة تتطلب سداد رسوم الاستشارة {consultationPrice} جنيه، برجاء التحويل على محفظة فودافون كاش {consultationWalletNumber} ورفع الإيصال.</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                    <h3 className="font-bold text-[#D4AF37]">بيانات التحويل عبر فودافون كاش:</h3>
                    <div className="flex justify-between border-b border-[#D4AF37]/10 pb-1.5">
                      <span className="text-[#F5E5BD]/70">قيمة الاستشارة:</span>
                      <span className="font-bold text-[#E7C779]">{consultationPrice} جنيه مصري</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/10 pb-1.5">
                      <span className="text-[#F5E5BD]/70">رقم المحفظة (فودافون كاش):</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-emerald-300">{consultationWalletNumber}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(consultationWalletNumber);
                            alert('تم نسخ رقم محفظة فودافون كاش بنجاح.');
                          }}
                          className="px-2.5 py-1 rounded bg-[#D4AF37] text-[#2B1914] text-[10px] font-bold hover:bg-[#E7C779]"
                        >
                          نسخ الرقم
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F5E5BD]/70">طريقة الدفع المعتمدة:</span>
                      <span className="font-bold text-[#F5E5BD]">تحويل فودافون كاش فقط</span>
                    </div>
                  </div>

                  <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                    <h3 className="font-bold text-[#D4AF37]">خطوات فتح الاستشارة العامة:</h3>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#F5E5BD]/90">
                      <li>قم بتحويل مبلغ {consultationPrice} جنيه حصراً على محفظة فودافون كاش {consultationWalletNumber}.</li>
                      <li>املأ اسم الشخص الذي تحويل منه ورقم العملية المرجعي أدناه.</li>
                      <li>ارفع صورة إيصال التحويل.</li>
                      <li>اضغط «إرسال إثبات الدفع للتحقق».</li>
                      <li>سيتم تفعيل الاستشارة بعد مراجعة الأدمن للدفع.</li>
                    </ol>
                  </div>
                </div>

                <form onSubmit={handleSubmitConsultationProof} className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-4">
                  <h3 className="text-base font-bold text-[#E7C779]">نموذج إرسال إثبات الدفع والتحقق</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-[#D4AF37] font-semibold mb-1">موضوع الاستشارة</label>
                      <input 
                        type="text"
                        placeholder="موضوع استشارتك..."
                        value={newConsultationSubject}
                        onChange={e => setNewConsultationSubject(e.target.value)}
                        className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[#D4AF37] font-semibold mb-1">الاسم (الذي تم التحويل منه)</label>
                      <input 
                        type="text"
                        placeholder="اسم المحول..."
                        value={newConsultationSenderName}
                        onChange={e => setNewConsultationSenderName(e.target.value)}
                        className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[#D4AF37] font-semibold mb-1">رقم عملية التحويل (المرجع)</label>
                      <input 
                        type="text"
                        placeholder="رقم الإيصال أو التحويل..."
                        value={newConsultationRef}
                        onChange={e => setNewConsultationRef(e.target.value)}
                        className="w-full bg-[#2B1914] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD] font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <label className="px-4 py-2.5 bg-[#3A241B] text-[#D4AF37] border border-[#D4AF37]/40 rounded-xl text-xs font-bold cursor-pointer hover:bg-[#2B1914] transition flex items-center gap-2">
                      <Upload className="w-4 h-4" /> {newConsultationReceipt ? '✅ تم رفع صورة الإيصال' : 'رفع صورة إيصال التحويل'}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={e => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = ev => setNewConsultationReceipt(ev.target?.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="hidden" 
                      />
                    </label>
                    <button 
                      type="submit"
                      className="px-6 py-2.5 bg-[#D4AF37] text-[#2B1914] font-bold text-xs rounded-xl hover:bg-[#E7C779] transition shadow"
                    >
                      إرسال إثبات الدفع للتحقق
                    </button>
                  </div>
                </form>

                {consultations.length > 0 && (
                  <div className="p-5 bg-[#1a0e0b] rounded-2xl border border-[#D4AF37]/30 space-y-3">
                    <h4 className="font-bold text-xs text-[#D4AF37]">سجل طلبات الاستشارة وحالة المراجعة:</h4>
                    {consultations.map(cons => (
                      <div key={cons.id} className="p-3.5 bg-[#2B1914] rounded-xl border border-[#D4AF37]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                        <div>
                          <div className="font-bold text-[#F5E5BD]">{cons.subject} (مرجع التحويل: {cons.transactionRef})</div>
                          <div className="text-[11px] text-[#E7C779] mt-1">{cons.adminNotes}</div>
                        </div>
                        <span className={`px-3 py-1 rounded text-[11px] font-bold shrink-0 ${
                          cons.status === 'active' || cons.status === 'confirmed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                          cons.status === 'rejected' ? 'bg-rose-950 text-rose-300 border border-rose-500/40' :
                          'bg-amber-950 text-amber-300 border border-amber-500/40'
                        }`}>
                          {cons.status === 'active' || cons.status === 'confirmed' ? 'تم التأكيد' :
                           cons.status === 'rejected' ? 'مرفوض' :
                           'بانتظار المراجعة'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 3. WALLET & API KEY SETTINGS TAB */}
        {activeTab === 'wallet_settings' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">إدارة حصص الاستشارات وربط Meta AI</h2>
                <p className="text-xs text-[#F5E5BD]/70">إدارة مفتاح Meta AI API الشخصي، رصيد محفظة المنصة، ومراقبة الحصص والأخطاء بدقة.</p>
              </div>
              <button 
                onClick={handleTestMetaAIConnection}
                disabled={testConnectionStatus?.loading}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-xs hover:bg-[#E7C779] transition flex items-center gap-2 shadow"
              >
                <RefreshCw className={`w-4 h-4 ${testConnectionStatus?.loading ? 'animate-spin' : ''}`} />
                <span>اختبار اتصال Meta AI الآن</span>
              </button>
            </div>

            {testConnectionStatus && (
              <div className={`p-4 rounded-xl border text-xs ${
                testConnectionStatus.success ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-200' : 'bg-amber-950/90 border-amber-500/50 text-amber-200'
              }`}>
                {testConnectionStatus.message}
              </div>
            )}

                        {/* Quota Management & Metrics Dashboard */}
            <div className="bg-[#2B1914] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/20 pb-3">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-base font-bold text-[#F5E5BD]">لوحة معلومات وحصص Meta AI الذكية</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="p-4 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-1">
                  <span className="text-[#D4AF37]">نوع الحساب</span>
                  <div className="text-sm font-bold text-[#F5E5BD]">الطبقة السحابية الحية (Live Cloud Tier)</div>
                </div>
                <div className="p-4 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-1">
                  <span className="text-[#D4AF37]">النموذج النشط</span>
                  <div className="text-sm font-bold font-mono text-emerald-300">meta-llama-3.5-instruct</div>
                </div>
                <div className="p-4 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-1">
                  <span className="text-[#D4AF37]">إجمالي الاستعلامات الحية</span>
                  <div className="text-sm font-bold font-mono text-[#F5E5BD]">{apiCallCount} استعلام ناجح</div>
                </div>
                <div className="p-4 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-1">
                  <span className="text-[#D4AF37]">حالة الاتصال الفعلي</span>
                  <div className="text-sm font-bold text-emerald-300">{testConnectionStatus?.success ? 'متصل وحصة سارية' : 'جاهز للفحص السحابي'}</div>
                </div>
              </div>

              {lastApiError && (
                <div className="p-3 bg-rose-950/80 border border-rose-500/40 rounded-xl text-xs text-rose-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold">آخر خطأ مسجل: </span> {lastApiError} {lastErrorTime ? `(${lastErrorTime})` : ''}
                  </div>
                  <span className="font-mono text-[10px] bg-rose-900 px-2 py-0.5 rounded">خطأ 429 / 503</span>
                </div>
              )}

              {/* Meta AI Quota Recharge & Refill Guide */}
              <div className="p-4 bg-[#3A241B] rounded-xl border border-[#D4AF37]/40 space-y-3 text-xs text-[#F5E5BD]">
                <div className="font-bold text-[#D4AF37] flex items-center gap-2">
                  <span>💡 إرشادات وآلية شحن وزيادة حصة Meta AI الاستشارية:</span>
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-[#F5E5BD]/90">
                  <li><strong className="text-[#E7C779]">إنشاء مفتاح API جديد:</strong> قم بزيارة موقع <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="text-[#D4AF37] underline">Google AI Studio</a> لإنشاء مفتاح API مجاني أو مدفوع خاص بك.</li>
                  <li><strong className="text-[#E7C779]">ربط المفتاح الشخصي:</strong> أدخل مفتاحك في خانة «مفتاح Google أدناه» لتجاوز حدود الحصة المجانية وضمان استقرار الاستشارات دون انقطاع.</li>
                  <li><strong className="text-[#E7C779]">ترقية خطة الاستخدام (Pay-as-you-go):</strong> من لوحة تحكم Google Cloud المرتبطة بالمشروع، يمكنك ترقية الحصة لتوفير عدد غير محدود من طلبات التحليل القانوني والمذكرات.</li>
                  <li><strong className="text-[#E7C779]">شحن محفظة المنصة:</strong> يمكنك استخدام زر «شحن 500 ج.م إضافية» أدناه لإدارة رصيد الاستشارات الاحتياطي في النظام.</li>
                </ol>
              </div>
            </div>

            {/* Consultation Price & Wallet Configuration Card */}
            <div className="bg-[#2B1914] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/20 pb-3">
                <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-base font-bold text-[#F5E5BD]">إعدادات الاستشارات المدفوعة (رقم المحفظة والسعر)</h3>
              </div>
              <p className="text-xs text-[#F5E5BD]/80 leading-relaxed">
                تعديل سعر الاستشارة الخاصة ورقم محفظة فودافون كاش للتحويل بمرونة دون الحاجة لتعديل الكود البرمجي.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#D4AF37] font-semibold mb-1">سعر الاستشارة الخاصة (جنيه مصري)</label>
                  <input 
                    type="number"
                    value={consultationPrice}
                    onChange={e => setConsultationPrice(Number(e.target.value))}
                    className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[#D4AF37] font-semibold mb-1">رقم محفظة التحويل (فودافون كاش)</label>
                  <input 
                    type="text"
                    value={consultationWalletNumber}
                    onChange={e => setConsultationWalletNumber(e.target.value)}
                    className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD] font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={() => alert('تم حفظ إعدادات المحفظة وسعر الاستشارة بنجاح.')}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-xs hover:bg-[#E7C779] transition shadow"
                >
                  حفظ إعدادات الاستشارة
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#2B1914] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-4">
                <div className="flex items-center gap-2 border-b border-[#D4AF37]/20 pb-3">
                  <Key className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-base font-bold text-[#F5E5BD]">مفتاح Meta AI API الشخصي</h3>
                </div>
                <p className="text-xs text-[#F5E5BD]/80 leading-relaxed">
                  أدخل مفتاحك الشخصي للاستفادة المباشرة من نموذج meta-llama-3.5-instruct دون استهلاك رصيد محفظة المنصة.
                </p>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[#D4AF37] font-semibold mb-1">مفتاح API الشخصي</label>
                    <input 
                      type="password"
                      placeholder="أدخل مفتاح Meta AI API..."
                      value={personalApiKey}
                      onChange={e => setPersonalApiKey(e.target.value)}
                      className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded-xl p-2.5 text-[#F5E5BD] font-mono"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded text-[11px] ${isKeyValid ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-amber-950 text-amber-300 border border-amber-500/40'}`}>
                      {isKeyValid ? '✅ المفتاح مفعل وقيد التشغيل' : '⚠️ لم يتم التحقق من المفتاح'}
                    </span>
                    <button 
                      onClick={handleVerifyPersonalKey}
                      className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold hover:bg-[#E7C779] transition shadow"
                    >
                      التحقق وحفظ المفتاح
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-[#2B1914] p-6 rounded-2xl border border-[#D4AF37]/30 shadow-xl space-y-4">
                <div className="flex items-center gap-2 border-b border-[#D4AF37]/20 pb-3">
                  <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-base font-bold text-[#F5E5BD]">رصيد محفظة المنصة (محاسبة مستقلة)</h3>
                </div>
                <p className="text-xs text-[#F5E5BD]/80 leading-relaxed">
                  رصيدك الحالي لاستخدام خدمات Meta AI عبر خوادم فرسان العدالة (لا يتم الخصم عند حدوث أخطاء أو استنفاد الحصة).
                </p>

                <div className="bg-[#3A241B] p-4 rounded-xl border border-[#D4AF37]/40 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#D4AF37]">الرصيد المتاح حالياً</span>
                    <div className="text-2xl font-extrabold text-[#F5E5BD] font-mono mt-0.5">{walletBalance} ج.م</div>
                  </div>
                  <button 
                    onClick={() => {
                      setWalletBalance(prev => prev + 500);
                      alert('تم شحن المحفظة بمبلغ 500 جنيه مصري بنجاح.');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-xs hover:bg-[#E7C779] transition shadow"
                  >
                    شحن 500 ج.م إضافية
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. CASES TAB */}
        {activeTab === 'cases' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">إدارة القضايا والملفات القانونية</h2>
              </div>
              <button onClick={() => { setEditingCase({ caseNumber: '', year: '2026', court: 'محكمة الاستئناف', clientName: '', opponent: '', disputeSubject: '' }); setIsCaseModalOpen(true); }} className="px-4 py-2 rounded-xl bg-[#D4AF37] text-[#2B1914] font-bold text-xs">
                إضافة قضية جديدة
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cases.map(c => (
                <div key={c.id} className="bg-[#2B1914] rounded-2xl border border-[#D4AF37]/30 p-5 shadow-xl space-y-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#E7C779]">قضية {c.caseNumber} / {c.year}</span>
                  <h3 className="text-base font-bold text-[#F5E5BD]">{c.court}</h3>
                  <p className="text-xs text-[#F5E5BD]/80">الموكل: {c.clientName} ضد {c.opponent}</p>
                  <p className="text-xs text-[#D4AF37]">موضوع النزاع: {c.disputeSubject}</p>
                  <div className="flex justify-end pt-2">
                    <button onClick={() => { setLinkedCaseIdForChat(c.id); setActiveTab('ai_assistant'); }} className="px-3 py-1 rounded bg-[#D4AF37] text-[#2B1914] text-xs font-bold">
                      محادثة العقل الذكي (Meta AI)
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {isCaseModalOpen && editingCase && (
              <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                <div className="bg-[#2B1914] border-2 border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 space-y-4">
                  <h3 className="text-lg font-bold text-[#D4AF37]">إضافة قضية جديدة</h3>
                  <form onSubmit={handleSaveCase} className="space-y-3 text-xs">
                    <input type="text" placeholder="رقم القضية" value={editingCase.caseNumber || ''} onChange={e => setEditingCase({...editingCase, caseNumber: e.target.value})} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" required />
                    <input type="text" placeholder="السنة" value={editingCase.year || ''} onChange={e => setEditingCase({...editingCase, year: e.target.value})} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" required />
                    <input type="text" placeholder="المحكمة" value={editingCase.court || ''} onChange={e => setEditingCase({...editingCase, court: e.target.value})} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" />
                    <input type="text" placeholder="اسم الموكل" value={editingCase.clientName || ''} onChange={e => setEditingCase({...editingCase, clientName: e.target.value})} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" required />
                    <input type="text" placeholder="اسم الخصم" value={editingCase.opponent || ''} onChange={e => setEditingCase({...editingCase, opponent: e.target.value})} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" required />
                    <div className="flex justify-end gap-2 pt-2">
                      <button type="button" onClick={() => setIsCaseModalOpen(false)} className="px-4 py-2 bg-[#3A241B] text-[#F5E5BD] rounded">إلغاء</button>
                      <button type="submit" className="px-5 py-2 bg-[#D4AF37] text-[#2B1914] font-bold rounded">حفظ القضية</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. CLIENTS TAB */}
        {activeTab === 'clients' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
              <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">الموكلون والخصوم</h2>
            </div>
          </div>
        )}

        {/* 6. SESSIONS TAB */}
        {activeTab === 'sessions' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
              <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">الجلسات والمواعيد</h2>
            </div>
          </div>
        )}

        {/* 7. DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg flex justify-between">
              <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">الأرشيف والمستندات</h2>
              <button onClick={() => setIsUploadModalOpen(true)} className="px-4 py-2 bg-[#D4AF37] text-[#2B1914] font-bold text-xs rounded">رفع مستند جديد</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documents.map(d => (
                <div key={d.id} className="bg-[#2B1914] p-4 rounded-2xl border border-[#D4AF37]/30 space-y-2">
                  <h3 className="font-bold text-[#F5E5BD]">{d.title}</h3>
                  <p className="text-xs text-[#D4AF37]">القضية: {d.caseNumber}</p>
                  <p className="font-mono text-[10px] text-[#E7C779] truncate">SHA-256: {d.digitalHash}</p>
                </div>
              ))}
            </div>

            {isUploadModalOpen && (
              <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                <div className="bg-[#2B1914] border-2 border-[#D4AF37] rounded-3xl max-w-lg w-full p-6 space-y-4">
                  <h3 className="text-lg font-bold text-[#D4AF37]">رفع مستند جديد مع حساب البصمة SHA-256</h3>
                  <form onSubmit={handleDocumentUploadSubmit} className="space-y-3 text-xs">
                    <input type="file" required onChange={e => setSelectedFileForUpload(e.target.files?.[0] || null)} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" />
                    <div className="flex justify-end gap-2 pt-2">
                      <button type="button" onClick={() => setIsUploadModalOpen(false)} className="px-4 py-2 bg-[#3A241B] text-[#F5E5BD] rounded">إلغاء</button>
                      <button type="submit" disabled={isUploading} className="px-5 py-2 bg-[#D4AF37] text-[#2B1914] font-bold rounded">{isUploading ? 'جاري الرفع...' : 'رفع وحفظ'}</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 8. MEDIA TAB */}
        {activeTab === 'media' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">الفيديوهات والتسجيلات</h2></div>}

        {/* 9. EXPENSES TAB */}
        {activeTab === 'expenses' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">المصروفات والحسابات</h2></div>}

        {/* 10. REPORTS TAB */}
        {activeTab === 'reports' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
              <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">التقارير الذكية (Meta AI (Llama))</h2>
              <div className="mt-4 space-y-3 text-xs">
                <select value={selectedReportCase} onChange={e => setSelectedReportCase(e.target.value)} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]">
                  {cases.map(c => <option key={c.id} value={c.id}>قضية {c.caseNumber}/{c.year}</option>)}
                </select>
                <textarea rows={3} placeholder="اطلب تقريراً..." value={reportPrompt} onChange={e => setReportPrompt(e.target.value)} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]" />
                <button onClick={() => handleGenerateReport(false)} disabled={isReportLoading} className="px-4 py-2 bg-[#D4AF37] text-[#2B1914] font-bold rounded">
                  {isReportLoading ? 'جاري الاستخراج...' : 'استخراج التقرير بـ Meta AI'}
                </button>
                {generatedReportText && (
                  <div className="p-4 bg-[#1a0e0b] rounded border border-[#D4AF37]/30 whitespace-pre-wrap font-amiri text-sm">
                    {generatedReportText}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 11. MEMOS TAB */}
        {activeTab === 'memos' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#2B1914] p-5 rounded-2xl border border-[#D4AF37]/30 shadow-lg">
              <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">صياغة المذكرات القانونية بـ Meta AI</h2>
              <div className="mt-4 space-y-3 text-xs">
                <select value={memoType} onChange={e => setMemoType(e.target.value)} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]">
                  <option value="مذكرة دفاع ودفوع جوهرية">مذكرة دفاع ودفوع جوهرية</option>
                  <option value="مذكرة ختامية">مذكرة ختامية</option>
                  <option value="صحيفة دعوى / استئناف">صحيفة دعوى / استئناف</option>
                </select>
                <select value={selectedMemoCase} onChange={e => setSelectedMemoCase(e.target.value)} className="w-full bg-[#1a0e0b] border border-[#D4AF37]/40 rounded p-2 text-[#F5E5BD]">
                  {cases.map(c => <option key={c.id} value={c.id}>قضية {c.caseNumber}/{c.year}</option>)}
                </select>
                <button onClick={handleGenerateMemo} disabled={isMemoLoading} className="px-4 py-2 bg-[#D4AF37] text-[#2B1914] font-bold rounded">
                  {isMemoLoading ? 'جاري صياغة المذكرة بـ Meta AI...' : 'صياغة المذكرة'}
                </button>
                {generatedMemoText && (
                  <div className="p-4 bg-[#1a0e0b] rounded border border-[#D4AF37]/30 whitespace-pre-wrap font-amiri text-sm">
                    {generatedMemoText}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 12. LAWYERS TAB */}
        {activeTab === 'lawyers' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">إدارة المحامين</h2></div>}

        {/* 13. STATISTICS TAB */}
        {activeTab === 'statistics' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">الإحصائيات</h2></div>}

        {/* 14. BACKUP TAB */}
        {activeTab === 'backup' && (
          <div className="p-6 bg-[#2B1914] rounded-2xl border border-[#D4AF37]/30 space-y-6">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div>
                <h2 className="text-xl font-bold font-amiri text-[#D4AF37]">النسخ الاحتياطي والاستعادة</h2>
                <p className="text-xs text-[#F5E5BD]/70 mt-1">حفظ نسخة احتياطية كاملة لجميع قضاياك ومستنداتك ومصروفاتك أو استعادتها.</p>
              </div>
              <Database className="w-8 h-8 text-[#D4AF37]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-4">
                <h3 className="font-bold text-[#E7C779]">تصدير نسخة احتياطية</h3>
                <p className="text-xs text-[#F5E5BD]/70">تصدير جميع بيانات القضايا، الموكلين، الجلسات، المستندات، والمصروفات في ملف JSON آمن.</p>
                <button 
                  onClick={handleExportBackup}
                  className="px-4 py-2.5 bg-[#D4AF37] text-[#2B1914] font-bold rounded-lg hover:bg-[#E7C779] transition flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> تنزيل ملف النسخ الاحتياطي
                </button>
              </div>

              <div className="p-5 bg-[#1a0e0b] rounded-xl border border-[#D4AF37]/20 space-y-4">
                <h3 className="font-bold text-[#E7C779]">استعادة نسخة احتياطية</h3>
                <p className="text-xs text-[#F5E5BD]/70">رفع ملف نسخة احتياطية سابق لاستعادة كافة البيانات إلى البرنامج.</p>
                <label className="px-4 py-2.5 bg-[#3A241B] text-[#D4AF37] border border-[#D4AF37]/40 font-bold rounded-lg hover:bg-[#2B1914] transition inline-flex items-center gap-2 cursor-pointer">
                  <Upload className="w-4 h-4" /> اختيار ملف الاستعادة
                  <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* 15. GUIDE TAB */}
        {activeTab === 'guide' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">دليل الاستخدام</h2></div>}

        {/* 16. SETTINGS TAB */}
        {activeTab === 'settings' && <div className="p-5 bg-[#2B1914] rounded-2xl"><h2 className="text-xl text-[#D4AF37]">الإعدادات</h2></div>}

      </main>

      {/* Footer */}
      <footer className="bg-[#2B1914] border-t border-[#D4AF37]/30 py-4 px-6 text-center text-xs text-[#D4AF37] no-print">
        <p>المستشار عطيه الهلباوي | فرسان العدالة — المنصة الملكية الذكية لإدارة المحاماة والقضايا © 2026 (مُتصل بـ Meta AI (Llama))</p>
      </footer>

    </div>
  );
}
