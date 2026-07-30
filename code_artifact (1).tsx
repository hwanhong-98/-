import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Search, 
  Filter, 
  FileText, 
  Copy, 
  Check, 
  Edit3, 
  Trash2, 
  Plus, 
  UserCheck, 
  GraduationCap, 
  RefreshCw, 
  Download, 
  ChevronRight, 
  BarChart2, 
  Settings, 
  AlertCircle,
  Eye,
  CheckCircle2,
  FileSpreadsheet,
  Zap,
  ClipboardList,
  QrCode,
  Share2,
  Send,
  Smartphone,
  Laptop,
  HelpCircle,
  ArrowRight,
  User,
  Lock,
  Layers
} from 'lucide-react';

const SUBJECT_OPTIONS = [
  '공통국어2',
  '공통수학2',
  '통합사회2',
  '통합과학2',
  '한국사2',
  '공통영어2'
];

const INITIAL_SUBMISSIONS = [
  {
    id: 'sub-1',
    studentName: '김민준',
    grade: 1,
    classNum: 2,
    number: 5,
    subject: '공통국어2',
    title: '《구운몽》의 환몽 구조 탐구 및 서사 비판 자기평가서',
    content: `[수업 및 활동 내용] 고전 소설 《구운몽》 수업 중 환몽 구조의 기능과 주제의식에 대해 탐구함. 
[자기 평가 및 성찰] 단문 분석에 그치지 않고 성진의 환몽 경험이 자아 성찰과 심리적 성장에 미친 영향을 서사적 맥락에서 다각도로 검토함. 현실과 꿈의 경계에서 주인공이 겪는 가치관의 혼란을 정리하고, 현대 스토리텔링 문학 및 가상현실(VR) 서사 기법과의 구조적 유사성을 비교·분석하는 보고서를 스스로 작성함. 고전 문학이 현대 대중문화의 뿌리가 될 수 있음을 성찰하며 비판적 사고력을 함양함.`,
    submittedAt: '2026-07-20',
    career: '국어국문학 / 문학평론가',
    status: 'completed',
    seutuk: `《구운몽》의 환몽 구조에 정통하여 작품 속 서사 전개와 인물의 심리적 변화 관계를 논리적으로 규명함. 성진의 환몽 경험을 단순한 일탈이 아닌 자아 성숙을 위한 필수 과정으로 해석하는 독창적 시각을 제시함. 특히 현대 판타지 문학 및 가상현실 콘텐츠의 서사 기법과 고전 소설의 구조적 공통점을 비교 분석하는 보고서를 작성하여 문학적 통찰력을 입증함. 고전 문학에 대한 깊이 있는 이해를 바탕으로 비판적 읽기와 창의적 재해석 능력이 매우 뛰어남.`
  },
  {
    id: 'sub-2',
    studentName: '이서연',
    grade: 1,
    classNum: 3,
    number: 12,
    subject: '통합과학2',
    title: '외계 행성 탐사 기술 및 분광학 탐구 자기평가서',
    content: `[수업 및 활동 내용] 우주 탐사 단원 탐구 활동 중 케플러 망원경과 제임스 웹 우주망원경의 관측 원리를 조사함.
[자기 평가 및 성찰] 대기 성분을 분석하는 분광학적 데이터 해석 원리를 자발적으로 탐구하여 학급에 공유함. 우주 탐사가 과학적 호기심을 넘어 지구 환경 보전과 인간 존재에 대한 윤리적 질문을 던진다는 점을 깨달음. 테라포밍 기술과 우주 쓰레기 관리 문제에 대한 모둠 토론을 주도하며 공학적 대안을 모색하는 융합적 문제 해결 자세를 보임.`,
    submittedAt: '2026-07-22',
    career: '천문우주학과 / 항공우주공학자',
    status: 'completed',
    seutuk: `우주 탐사 기술의 과학적 원리와 윤리적 쟁점을 주도적으로 탐구함. 제임스 웹 망원경의 분광학 기법을 활용한 외계 행성 대기 분석 원리를 스터디하여 발표하는 등 자발적 학업 열의를 보임. 기술적 성과에 국한되지 않고 우주 환경 윤리 및 우주 쓰레기 문제 해결을 위한 공학적·윤리적 대안을 모색하며 과학자로서의 사명감과 융합적 사고력을 발휘함.`
  },
  {
    id: 'sub-3',
    studentName: '박도현',
    grade: 1,
    classNum: 1,
    number: 18,
    subject: '통합사회2',
    title: '정의론 관점 비교 및 소득 불평등 해소 정책 평가서',
    content: `[수업 및 활동 내용] 사회 불평등 단원에서 벤담의 공리주의와 롤스의 정의론을 현대 경제 정책에 적용 분석함.
[자기 평가 및 성찰] 한국 사회의 빈부격차 지표(지니계수, 상대적 빈곤율) 데이터를 직접 통계청 자료에서 수집하여 가공함. 소득 재분배 정책의 타당성을 정의론 사상에 근거하여 논리적으로 정립하였으며, 단순 시혜적 복지가 아닌 제도적 기회 공정성 구축의 중요성을 도출해 내는 비판적 분석 능력을 발휘함.`,
    submittedAt: '2026-07-25',
    career: '행정학과 / 공공정책 연구원',
    status: 'pending',
    seutuk: ''
  }
];

const calculateNeisBytes = (text) => {
  if (!text) return 0;
  let bytes = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code > 127) {
      bytes += 3; // Modern NEIS standard (Korean = 3 bytes)
    } else if (code === 10) {
      bytes += 2; // Newline
    } else {
      bytes += 1; // ASCII
    }
  }
  return bytes;
};

// Helper function to check if student mode should be active on page load
const checkStudentModeFromUrl = () => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get('mode') || params.get('role');
    const isStudentHash = window.location.hash.includes('student');
    return modeParam === 'student' || isStudentHash;
  }
  return false;
};

export default function App() {
  const isInitialStudent = useMemo(() => checkStudentModeFromUrl(), []);

  const [userRole, setUserRole] = useState(isInitialStudent ? 'student' : 'teacher'); // 'teacher' | 'student'
  const [isStudentOnlyMode, setIsStudentOnlyMode] = useState(isInitialStudent);
  const [activeTab, setActiveTab] = useState(isInitialStudent ? 'student_form' : 'submissions'); // 'submissions' | 'generator' | 'student_form'

  // Custom Deployed URL State for QR code generation
  const [customShareUrl, setCustomShareUrl] = useState(() => {
    if (typeof window !== 'undefined') {
      const currentOrigin = window.location.origin;
      const currentPath = window.location.pathname;
      if (currentOrigin.includes('localhost') || currentOrigin.includes('127.0.0.1') || currentOrigin === 'null' || currentOrigin.includes('about:')) {
        return 'https://your-school-app.vercel.app';
      }
      return `${currentOrigin}${currentPath}`;
    }
    return 'https://your-school-app.vercel.app';
  });

  // Teacher PIN Security State
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [teacherPin, setTeacherPin] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('eduai_teacher_pin') || '1234';
    }
    return '1234';
  });

  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [pinForm, setPinForm] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });

  const [submissions, setSubmissions] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('eduai_submissions');
      if (saved) {
        try { return JSON.parse(saved); } catch (e) { console.error(e); }
      }
    }
    return INITIAL_SUBMISSIONS;
  });

  const [selectedSubId, setSelectedSubId] = useState('sub-1');
  const [editableDraft, setEditableDraft] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Filtering states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [selectedClass, setSelectedClass] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  // AI Generator options & progress states
  const [isGenerating, setIsGenerating] = useState(false);
  const [isBatchGenerating, setIsBatchGenerating] = useState(false);
  const [promptSettings, setPromptSettings] = useState({
    competencyFocus: '주도적 탐구력 및 비판적 사고력',
    customDirective: '학생의 진로 희망과 연계하여 지적 확장 과정을 구체적으로 기술할 것'
  });

  // Student Input Form State
  const [studentForm, setStudentForm] = useState({
    studentName: '',
    grade: 1,
    classNum: 1,
    number: 1,
    subject: '공통국어2',
    title: '',
    content: '',
    career: ''
  });
  const [studentSubmitSuccess, setStudentSubmitSuccess] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isQrEnlarged, setIsQrEnlarged] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkMode = () => {
        const isStudent = checkStudentModeFromUrl();
        if (isStudent) {
          setUserRole('student');
          setIsStudentOnlyMode(true);
          setActiveTab('student_form');
        }
      };

      checkMode();
      window.addEventListener('hashchange', checkMode);
      window.addEventListener('popstate', checkMode);
      return () => {
        window.removeEventListener('hashchange', checkMode);
        window.removeEventListener('popstate', checkMode);
      };
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('eduai_submissions', JSON.stringify(submissions));
    }
  }, [submissions]);

  // Derived full shareable student link
  const fullStudentLink = useMemo(() => {
    let baseUrl = customShareUrl.trim();
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      baseUrl = `https://${baseUrl}`;
    }
    // Clean trailing slash
    baseUrl = baseUrl.replace(/\/$/, '');
    return `${baseUrl}?mode=student#student`;
  }, [customShareUrl]);

  const activeSubmission = useMemo(() => {
    return submissions.find(s => s.id === selectedSubId) || submissions[0] || null;
  }, [submissions, selectedSubId]);

  useEffect(() => {
    if (activeSubmission) {
      setEditableDraft(activeSubmission.seutuk || '');
    }
  }, [selectedSubId, activeSubmission]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter(item => {
      const matchSearch = 
        item.studentName.includes(searchTerm) ||
        item.title.includes(searchTerm) ||
        item.content.includes(searchTerm) ||
        item.subject.includes(searchTerm);
      
      const matchSubject = selectedSubject === 'ALL' || item.subject === selectedSubject;
      const matchClass = selectedClass === 'ALL' || String(item.classNum) === selectedClass;
      const matchStatus = selectedStatus === 'ALL' || item.status === selectedStatus;

      return matchSearch && matchSubject && matchClass && matchStatus;
    });
  }, [submissions, searchTerm, selectedSubject, selectedClass, selectedStatus]);

  const generateMockSeutuk = (targetSub) => {
    const focus = promptSettings.competencyFocus || '자기주도적 탐구 능력';
    return `${targetSub.subject} 수업시간 중 '${targetSub.title}' 활동을 진행하며 주도적인 학업 열의와 깊이 있는 탐구 자세를 보임. ${targetSub.content.slice(0, 120)}... 와 같은 자기평가 내용을 바탕으로, 인과관계 중심의 자료 분석 능력과 ${focus}을(를) 정교하게 발휘함. 자신의 희망 진로인 (${targetSub.career || '관련 분야'})와(과) 연계하여 이론적 지식을 구체적인 사회 및 과학 현장에 접목하려는 지적 호기심이 뛰어나며, 성찰적 사고를 생활기록부상의 특기사항으로 훌륭히 연결 지음.`;
  };

  const handleGenerateSeutuk = async (targetSub = activeSubmission) => {
    if (!targetSub) return;

    setIsGenerating(true);
    showToast(`${targetSub.studentName} 학생의 자기평가서로 세특 초안을 생성 중입니다...`);

    try {
      // Simulate intelligent processing delay
      await new Promise(res => setTimeout(res, 1200));
      const generatedText = generateMockSeutuk(targetSub);

      setSubmissions(prev => prev.map(s => {
        if (s.id === targetSub.id) {
          return {
            ...s,
            seutuk: generatedText,
            status: 'completed'
          };
        }
        return s;
      }));

      if (targetSub.id === selectedSubId) {
        setEditableDraft(generatedText);
      }
      showToast(`${targetSub.studentName} 학생의 세특 작성이 완료되었습니다!`);
    } catch (error) {
      console.error('Seutuk Generation Error:', error);
      showToast('AI 세특 생성 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBatchGenerate = async () => {
    const pendingList = submissions.filter(s => s.status === 'pending');
    if (pendingList.length === 0) {
      showToast('변환 대기 중인(미완료) 학생 자기평가서가 없습니다.');
      return;
    }

    setIsBatchGenerating(true);
    showToast(`총 ${pendingList.length}명의 대기 학생 세특을 일괄 자동 변환 중입니다...`);

    try {
      for (let i = 0; i < pendingList.length; i++) {
        const item = pendingList[i];
        await new Promise(res => setTimeout(res, 800));
        const newSeutuk = generateMockSeutuk(item);

        setSubmissions(prev => prev.map(s => {
          if (s.id === item.id) {
            return {
              ...s,
              seutuk: newSeutuk,
              status: 'completed'
            };
          }
          return s;
        }));
      }
      showToast(`모든 대기 학생(${pendingList.length}명)의 세특 일괄 변환이 완료되었습니다!`);
    } catch (e) {
      showToast('일괄 변환 과정에서 오류가 발생했습니다.');
    } finally {
      setIsBatchGenerating(false);
    }
  };

  const handleSaveDraft = () => {
    if (!activeSubmission) return;
    setSubmissions(prev => prev.map(s => {
      if (s.id === activeSubmission.id) {
        return {
          ...s,
          seutuk: editableDraft,
          status: editableDraft.trim() ? 'completed' : 'pending'
        };
      }
      return s;
    }));
    showToast('수정된 세특 내용이 저장되었습니다.');
  };

  const handleCopyToClipboard = (text, label = '텍스트가') => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    showToast(`${label} 클립보드에 복사되었습니다!`);
  };

  const handleDeleteSubmission = (id) => {
    setSubmissions(prev => prev.filter(s => s.id !== id));
    showToast('자기평가서 항목이 삭제되었습니다.');
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (pinForm.currentPin !== teacherPin) {
      showToast('현재 비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!pinForm.newPin || pinForm.newPin.length < 4) {
      showToast('새 비밀번호는 4자리 이상이어야 합니다.');
      return;
    }
    if (pinForm.newPin !== pinForm.confirmPin) {
      showToast('새 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    setTeacherPin(pinForm.newPin);
    if (typeof window !== 'undefined') {
      localStorage.setItem('eduai_teacher_pin', pinForm.newPin);
    }
    setShowChangePinModal(false);
    setPinForm({ currentPin: '', newPin: '', confirmPin: '' });
    showToast('교사 비밀번호가 성공적으로 변경되었습니다!');
  };

  const handleStudentFormSubmit = (e) => {
    e.preventDefault();
    if (!studentForm.studentName || !studentForm.title || !studentForm.content) {
      showToast('이름, 자기평가서 제목, 내용을 모두 입력해 주세요.');
      return;
    }

    const newItem = {
      id: `sub-${Date.now()}`,
      studentName: studentForm.studentName,
      grade: 1, // Fixed 1학년
      classNum: Number(studentForm.classNum),
      number: Number(studentForm.number),
      subject: studentForm.subject,
      title: studentForm.title,
      content: studentForm.content,
      submittedAt: new Date().toISOString().split('T')[0],
      career: studentForm.career || '자율 탐구',
      status: 'pending',
      seutuk: ''
    };

    setSubmissions(prev => [newItem, ...prev]);
    setStudentSubmitSuccess(newItem);
    
    // Reset form for next submission
    setStudentForm({
      studentName: '',
      grade: 1,
      classNum: studentForm.classNum,
      number: Number(studentForm.number) < 30 ? Number(studentForm.number) + 1 : 1,
      subject: studentForm.subject,
      title: '',
      content: '',
      career: ''
    });

    showToast('자기평가서가 성공적으로 선생님께 제출되었습니다!');
  };

  const handleExportCSV = () => {
    const headers = ['학번', '이름', '과목', '희망진로', '자기평가서 제목', '작성된 세특(NEIS)', 'NEIS 바이트'];
    const rows = submissions.map(s => [
      `${s.grade}학년 ${s.classNum}반 ${s.number}번`,
      s.studentName,
      s.subject,
      s.career || '-',
      `"${s.title.replace(/"/g, '""')}"`,
      `"${(s.seutuk || '').replace(/"/g, '""')}"`,
      calculateNeisBytes(s.seutuk)
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `1학년_과목별_세특_자기평가서_수합_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('전체 데이터가 엑셀(CSV)로 내보내졌습니다.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-slate-700 animate-bounce">
          <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Banner */}
      {!isStudentOnlyMode ? (
        <div className="bg-slate-900 text-slate-200 px-4 py-2 border-b border-slate-800 text-xs">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30 font-bold">
                모드 선택
              </span>
              <span>현재 모드: <strong className="text-white">{userRole === 'teacher' ? '👨‍🏫 교사 수합·세특 변환 관리자' : '🎓 학생 전용 제출 포털'}</strong></span>
            </div>

            <div className="flex items-center space-x-2">
              {userRole === 'teacher' && (
                <button
                  onClick={() => setShowChangePinModal(true)}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition font-semibold flex items-center gap-1 border border-slate-700 mr-1"
                >
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>비밀번호 변경</span>
                </button>
              )}

              <button
                onClick={() => {
                  setUserRole('teacher');
                  setIsStudentOnlyMode(false);
                  setActiveTab('submissions');
                }}
                className={`px-3 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
                  userRole === 'teacher' 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>교사 관리 모드</span>
              </button>

              <button
                onClick={() => {
                  setUserRole('student');
                  setIsStudentOnlyMode(true);
                  setActiveTab('student_form');
                  if (typeof window !== 'undefined') {
                    window.location.hash = 'student';
                  }
                }}
                className={`px-3 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
                  userRole === 'student' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>학생 제출 전용 모드</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-900 text-emerald-100 px-4 py-2 border-b border-emerald-800 text-xs">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="bg-emerald-700 text-white px-2 py-0.5 rounded font-bold text-[11px] flex items-center gap-1">
                <Lock className="w-3 h-3" />
                학생 전용 온라인 제출창구 (보안 고정)
              </span>
              <span className="hidden sm:inline">자기평가서 제출을 완료한 후 창을 닫으시면 됩니다.</span>
            </div>
            
            <button
              onClick={() => setShowPinModal(true)}
              className="text-emerald-300 hover:text-white font-semibold text-[11px] flex items-center gap-1 transition underline"
            >
              <Lock className="w-3 h-3" />
              <span>교사 모드 인증</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-bold shadow-md shadow-indigo-100">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                학생 자기평가서 수합 및 AI 세특 변환 시스템
                <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
                  2022 개정교육과정
                </span>
              </h1>
              <p className="text-xs text-slate-500">1학년 과목별 자기평가서 수합 · 생기부 표준 세특 변환 · NEIS 바이트 실시간 계산</p>
            </div>
          </div>

          {!isStudentOnlyMode && userRole === 'teacher' && (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsShareModalOpen(true)}
                className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200 transition flex items-center gap-1.5"
              >
                <QrCode className="w-4 h-4 text-emerald-600" />
                <span>학생 배포 안내 / QR</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>엑셀(CSV) 내보내기</span>
              </button>
            </div>
          )}
        </div>

        {/* Tab Selection Navigation for Teacher */}
        {!isStudentOnlyMode && userRole === 'teacher' && (
          <div className="max-w-7xl mx-auto px-4 flex border-t border-slate-100 text-xs font-bold">
            <button
              onClick={() => setActiveTab('submissions')}
              className={`py-3 px-4 border-b-2 flex items-center gap-2 transition ${
                activeTab === 'submissions' 
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>1. 자기평가서 수합·조회 목록 ({submissions.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('generator')}
              className={`py-3 px-4 border-b-2 flex items-center gap-2 transition ${
                activeTab === 'generator' 
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>2. AI 세특 변환 및 원클릭 생기부 복사</span>
            </button>

            <button
              onClick={() => setActiveTab('student_form')}
              className={`py-3 px-4 border-b-2 flex items-center gap-2 transition ${
                activeTab === 'student_form' 
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>3. 직접 수합 등록 (교사 대리 입력)</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full p-4 md:p-6 flex-1 space-y-6">

        {/* STUDENT ONLY VIEW OR STUDENT FORM TAB */}
        {(isStudentOnlyMode || activeTab === 'student_form') && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xl space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-extrabold mb-2">
                  <Send className="w-3.5 h-3.5" />
                  <span>학생 제출 전용 양식</span>
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">과목별 수업 자기평가서 제출</h2>
                <p className="text-xs text-slate-500 mt-1">
                  수업 시간 동안 진행한 탐구 활동 및 성찰 내용을 상세히 작성해 주세요. 제출된 내용은 선생님의 생활기록부 세특 기초자료로 활용됩니다.
                </p>
              </div>

              {/* Success Notification Box */}
              {studentSubmitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-800 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>성공적으로 제출되었습니다!</span>
                  </div>
                  <p>
                    <strong>{studentSubmitSuccess.studentName}</strong> 학생 ({studentSubmitSuccess.grade}학년 {studentSubmitSuccess.classNum}반 {studentSubmitSuccess.number}번)의 <strong>[{studentSubmitSuccess.subject}]</strong> 자기평가서가 정상 등록되었습니다.
                  </p>
                  <button
                    onClick={() => setStudentSubmitSuccess(null)}
                    className="text-emerald-700 underline font-bold pt-1 block hover:text-emerald-900"
                  >
                    + 다른 자기평가서 추가 제출하기
                  </button>
                </div>
              )}

              <form onSubmit={handleStudentFormSubmit} className="space-y-4 text-xs font-semibold">
                {/* Grade, Class, Number, Name Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-slate-600 mb-1">학년</label>
                    <select
                      disabled
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-700 font-bold"
                      value={1}
                    >
                      <option value={1}>1학년</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">반 선택 *</label>
                    <select
                      value={studentForm.classNum}
                      onChange={(e) => setStudentForm({ ...studentForm, classNum: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:ring-2 focus:ring-indigo-500"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => (
                        <option key={c} value={c}>{c}반</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">번호 선택 *</label>
                    <select
                      value={studentForm.number}
                      onChange={(e) => setStudentForm({ ...studentForm, number: Number(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:ring-2 focus:ring-indigo-500"
                    >
                      {Array.from({ length: 30 }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>{num}번</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">학생 이름 *</label>
                    <input
                      type="text"
                      value={studentForm.studentName}
                      onChange={(e) => setStudentForm({ ...studentForm, studentName: e.target.value })}
                      placeholder="예: 홍길동"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>

                {/* Subject & Career */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 mb-1">제출 과목 *</label>
                    <select
                      value={studentForm.subject}
                      onChange={(e) => setStudentForm({ ...studentForm, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold focus:ring-2 focus:ring-indigo-500"
                    >
                      {SUBJECT_OPTIONS.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 mb-1">희망 진로 분야 (선택)</label>
                    <input
                      type="text"
                      value={studentForm.career}
                      onChange={(e) => setStudentForm({ ...studentForm, career: e.target.value })}
                      placeholder="예: 컴퓨터공학 / 인공지능 연구원"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-slate-600 mb-1">자기평가서 제목 *</label>
                  <input
                    type="text"
                    value={studentForm.title}
                    onChange={(e) => setStudentForm({ ...studentForm, title: e.target.value })}
                    placeholder="예: 《구운몽》의 환몽 구조 탐구 및 서사 비판 자기평가서"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:ring-2 focus:ring-indigo-500 font-bold"
                    required
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-slate-600 mb-1">자기평가서 본문 내용 (수업활동, 배우고 느낀점, 성찰) *</label>
                  <textarea
                    rows={8}
                    value={studentForm.content}
                    onChange={(e) => setStudentForm({ ...studentForm, content: e.target.value })}
                    placeholder="[수업 및 활동 내용] 탐구활동 주제 및 과정...&#10;[자기 평가 및 성찰] 자신만의 성찰과 느낀 점, 지적 성장 과정..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3.5 focus:ring-2 focus:ring-indigo-500 leading-relaxed font-sans"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-emerald-200 transition text-sm flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>선생님께 자기평가서 제출하기</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 1: TEACHER SUBMISSIONS MANAGEMENT & FINDER */}
        {!isStudentOnlyMode && userRole === 'teacher' && activeTab === 'submissions' && (
          <div className="space-y-6">
            {/* Control & Search Bar */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="학생 이름, 제목, 과목, 키워드로 검색..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  {/* Subject Filter */}
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                  >
                    <option value="ALL">전체 과목 보기</option>
                    {SUBJECT_OPTIONS.map(sub => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>

                  {/* Class Filter */}
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                  >
                    <option value="ALL">전체 학반 보기</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => (
                      <option key={c} value={c}>{c}반</option>
                    ))}
                  </select>

                  {/* Status Filter */}
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                  >
                    <option value="ALL">전체 상태 (미변환 + 완료)</option>
                    <option value="pending">🟡 세특 미변환</option>
                    <option value="completed">🟢 세특 변환 완료</option>
                  </select>

                  {/* Batch Generation Button */}
                  <button
                    onClick={handleBatchGenerate}
                    disabled={isBatchGenerating}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition shadow-sm font-bold flex items-center space-x-1.5 disabled:opacity-50"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isBatchGenerating ? '일괄 변환 중...' : '미완료 학생 일괄 AI 세특 변환'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Submissions List & Detailed Preview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Submissions Cards */}
              <div className="lg:col-span-1 space-y-3 max-h-[700px] overflow-y-auto pr-1">
                <div className="flex justify-between items-center text-xs text-slate-500 font-bold px-1">
                  <span>검색 결과 ({filteredSubmissions.length}건)</span>
                  <span>클릭하여 내용 및 세특 확인</span>
                </div>

                {filteredSubmissions.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-slate-400 text-xs">
                    제출된 자기평가서가 없습니다.
                  </div>
                ) : (
                  filteredSubmissions.map(item => {
                    const isSelected = item.id === selectedSubId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedSubId(item.id);
                          setEditableDraft(item.seutuk || '');
                        }}
                        className={`p-4 rounded-2xl border transition cursor-pointer relative ${
                          isSelected
                            ? 'bg-indigo-50/80 border-indigo-500 shadow-md ring-1 ring-indigo-500'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold mr-1.5">
                              {item.grade}학년 {item.classNum}반 {item.number}번
                            </span>
                            <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-bold">
                              {item.subject}
                            </span>
                          </div>

                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            item.status === 'completed' 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {item.status === 'completed' ? '세특 완성' : '대기중'}
                          </span>
                        </div>

                        <h4 className="font-extrabold text-slate-900 text-sm mt-2 line-clamp-1">{item.title}</h4>
                        <div className="flex justify-between items-center mt-2 text-xs text-slate-500">
                          <span className="font-bold text-slate-700">{item.studentName}</span>
                          <span>{item.submittedAt}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Right Column: Active Submission View & Quick AI Converter */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
                {activeSubmission ? (
                  <>
                    <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="bg-slate-900 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-lg">
                            {activeSubmission.grade}학년 {activeSubmission.classNum}반 {activeSubmission.number}번
                          </span>
                          <span className="text-base font-extrabold text-slate-900">{activeSubmission.studentName}</span>
                          <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-lg font-bold border border-indigo-100">
                            {activeSubmission.subject}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 mt-2">{activeSubmission.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">희망 진로: <strong>{activeSubmission.career || '미지정'}</strong></p>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleDeleteSubmission(activeSubmission.id)}
                          className="p-2 text-slate-400 hover:text-red-600 transition"
                          title="삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Original Submission Text Box */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                        <span className="flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-indigo-600" />
                          학생 제출 자기평가서 본문
                        </span>
                        <button
                          onClick={() => handleCopyToClipboard(activeSubmission.content, '학생 자기평가서 본문이')}
                          className="text-slate-400 hover:text-slate-700 text-[11px] flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          <span>본문 복사</span>
                        </button>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-sans whitespace-pre-wrap max-h-48 overflow-y-auto">
                        {activeSubmission.content}
                      </div>
                    </div>

                    {/* Generated Seutuk Section */}
                    <div className="space-y-3 pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-amber-500" />
                          생성된 과목별 세부능력 및 특기사항(세특)
                        </span>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleGenerateSeutuk(activeSubmission)}
                            disabled={isGenerating}
                            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1 shadow-xs"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                            <span>{activeSubmission.seutuk ? 'AI 다시 생성' : 'AI 세특 생성'}</span>
                          </button>

                          <button
                            onClick={() => {
                              setActiveTab('generator');
                            }}
                            className="px-3 py-1.5 bg-slate-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>에디터에서 수정</span>
                          </button>
                        </div>
                      </div>

                      {activeSubmission.seutuk ? (
                        <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-200 space-y-3">
                          <p className="text-xs text-slate-800 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                            {activeSubmission.seutuk}
                          </p>

                          <div className="flex justify-between items-center text-[11px] border-t border-indigo-100 pt-2 text-indigo-900 font-bold">
                            <span>
                              NEIS 바이트: <strong className="text-indigo-600">{calculateNeisBytes(activeSubmission.seutuk)} Byte</strong> / 1500 Byte
                            </span>
                            <button
                              onClick={() => handleCopyToClipboard(activeSubmission.seutuk, '세특 문구가')}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg transition flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" />
                              <span>NEIS 원클릭 복사</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-6 text-center text-slate-400 text-xs space-y-2">
                          <p>아직 생성된 세특이 없습니다.</p>
                          <button
                            onClick={() => handleGenerateSeutuk(activeSubmission)}
                            className="bg-indigo-600 text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-indigo-700 transition"
                          >
                            ✨ 상단 버튼을 눌러 AI 세특 생성하기
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-400 text-xs">선택된 항목이 없습니다.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI SEUTUK CONVERTER & NEIS EDITOR */}
        {!isStudentOnlyMode && userRole === 'teacher' && activeTab === 'generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Box: Active Student Info & Custom Directives */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">AI 세특 프롬프트 및 강조 역량 설정</h3>
                  <p className="text-xs text-slate-500">학생 성찰 기록에서 강조하고 싶은 특기를 맞춤형으로 적용합니다.</p>
                </div>
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-lg font-bold">
                  {activeSubmission?.studentName || '선택 없음'}
                </span>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-slate-600 mb-1">강조 역량 키워드 설정</label>
                  <input
                    type="text"
                    value={promptSettings.competencyFocus}
                    onChange={(e) => setPromptSettings({ ...promptSettings, competencyFocus: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                    placeholder="예: 주도적 탐구력 및 비판적 사고력"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">추가 지시사항 및 생활기록부 작성 주의사항</label>
                  <textarea
                    rows={3}
                    value={promptSettings.customDirective}
                    onChange={(e) => setPromptSettings({ ...promptSettings, customDirective: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                    placeholder="예: 어미는 '~함', '~임'으로 끝나고 사교육 유발 어휘는 배제할 것"
                  />
                </div>

                {activeSubmission && (
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                    <span className="font-bold text-slate-700 block">선택된 학생 자기평가서 원문 요약</span>
                    <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-4">
                      {activeSubmission.content}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => handleGenerateSeutuk(activeSubmission)}
                  disabled={isGenerating || !activeSubmission}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{isGenerating ? 'AI가 세특 문장을 작성하고 있습니다...' : '맞춤 설정으로 세특 다시 생성'}</span>
                </button>
              </div>
            </div>

            {/* Right Box: NEIS Draft Editor & Real-time Byte Counter */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">NEIS 규격 세특 실시간 에디터</h3>
                    <p className="text-xs text-slate-500">교사 자유 수정 및 NEIS 바이트 실시간 검증</p>
                  </div>
                  
                  <button
                    onClick={handleSaveDraft}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>수정 사항 저장</span>
                  </button>
                </div>

                <textarea
                  rows={12}
                  value={editableDraft}
                  onChange={(e) => setEditableDraft(e.target.value)}
                  placeholder="AI 세특 생성 버튼을 누르시거나 직접 세특 문장을 작성하세요..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-sans leading-relaxed focus:ring-2 focus:ring-indigo-500 text-slate-800"
                />
              </div>

              {/* Byte Counter & Quick Copy */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">나이스(NEIS) 글자수 / 바이트</span>
                  <div className="text-base font-extrabold flex items-center space-x-2 mt-0.5">
                    <span className="text-indigo-400">{calculateNeisBytes(editableDraft)} Byte</span>
                    <span className="text-slate-500">/</span>
                    <span className="text-slate-300">{editableDraft.length} 자</span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopyToClipboard(editableDraft, '에디터의 세특이')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 shadow-md"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>복사하기</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: PIN Unlock Modal for Teacher Mode Switch */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">교사 관리 모드 잠금해제</h3>
              <p className="text-xs text-slate-500 mt-1">
                교사 인증 비밀번호(PIN)를 입력하세요.
              </p>
            </div>

            <input
              type="password"
              maxLength={12}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="PIN 번호 입력 (기본: 1234)"
              className="w-full text-center text-lg font-bold tracking-widest bg-slate-50 border border-slate-200 rounded-xl py-2.5 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              autoFocus
            />

            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => {
                  setShowPinModal(false);
                  setPinInput('');
                }}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition"
              >
                취소
              </button>
              <button
                onClick={() => {
                  if (pinInput === teacherPin) {
                    setIsStudentOnlyMode(false);
                    setUserRole('teacher');
                    setActiveTab('submissions');
                    setShowPinModal(false);
                    setPinInput('');
                    if (typeof window !== 'undefined') {
                      window.location.hash = '';
                    }
                    showToast('교사 관리자 모드로 전환되었습니다.');
                  } else {
                    showToast('비밀번호가 올바르지 않습니다.');
                  }
                }}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-xs font-bold transition"
              >
                인증
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Change Teacher PIN Modal */}
      {showChangePinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">교사 비밀번호(PIN) 변경</h3>
              </div>
              <button 
                onClick={() => setShowChangePinModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleChangePin} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">현재 비밀번호</label>
                <input
                  type="password"
                  value={pinForm.currentPin}
                  onChange={(e) => setPinForm({...pinForm, currentPin: e.target.value})}
                  placeholder="현재 비밀번호 입력"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">새 비밀번호</label>
                <input
                  type="password"
                  value={pinForm.newPin}
                  onChange={(e) => setPinForm({...pinForm, newPin: e.target.value})}
                  placeholder="새 비밀번호 입력 (4자리 이상)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">새 비밀번호 확인</label>
                <input
                  type="password"
                  value={pinForm.confirmPin}
                  onChange={(e) => setPinForm({...pinForm, confirmPin: e.target.value})}
                  placeholder="새 비밀번호 다시 입력"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  required
                />
              </div>

              <div className="pt-3 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowChangePinModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-bold"
                >
                  변경 완료
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Student Share Guide & QR Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900">학생 제출용 링크 및 QR 코드 배포</h3>
              </div>
              <button 
                onClick={() => setIsShareModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-amber-800 leading-relaxed">
                <strong className="block font-bold text-amber-900 mb-0.5">⚠️ 스마트폰 접속 안내 (페이지를 열 수 없는 이유)</strong>
                현재 화면이 미리보기(Preview)나 내 컴퓨터(`localhost`) 주소인 경우, 학생 스마트폰에서 QR을 찍으면 페이지를 찾을 수 없습니다. 
                이 앱을 Vercel/Netlify 등에 배포한 후 <strong>아래 웹사이트 주소란에 실제 주소를 입력</strong>하면 올바른 QR이 자동 생성됩니다.
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">실제 배포된 주소 (URL 입력)</label>
                <input
                  type="text"
                  value={customShareUrl}
                  onChange={(e) => setCustomShareUrl(e.target.value)}
                  placeholder="예: https://my-school-app.vercel.app"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-xs focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="bg-indigo-50/70 p-4 rounded-2xl border border-indigo-100 space-y-2">
                <span className="font-extrabold text-indigo-900 flex items-center gap-1 text-sm">
                  <Smartphone className="w-4 h-4 text-indigo-600" />
                  방법 1: 교실 태블릿/컴퓨터 직접 제출 (추천)
                </span>
                <p className="text-slate-600 leading-relaxed">
                  교실 내 패드나 PC에서 <strong>[학생 전용 모드]</strong>로 전환해두시면 학생들은 교사 데이터에 접근하지 못하고 자기평가서 제출만 수행할 수 있습니다.
                </p>
                <button
                  onClick={() => {
                    setIsShareModalOpen(false);
                    setUserRole('student');
                    setIsStudentOnlyMode(true);
                    setActiveTab('student_form');
                    if (typeof window !== 'undefined') {
                      window.location.hash = 'student';
                    }
                  }}
                  className="w-full mt-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl text-xs transition"
                >
                  👉 이 기기를 즉시 학생 제출 전용 화면으로 잠금 전환
                </button>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-extrabold text-slate-800 flex items-center gap-1 text-sm">
                  <Share2 className="w-4 h-4 text-slate-600" />
                  방법 2: 학생들에게 전용 URL 전달
                </span>
                <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between font-mono text-[11px] text-slate-700">
                  <span className="truncate">
                    {fullStudentLink}
                  </span>
                  <button
                    onClick={() => handleCopyToClipboard(fullStudentLink, '학생 전용 제출 링크가')}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded font-sans font-bold shrink-0 ml-2"
                  >
                    복사
                  </button>
                </div>
              </div>

              {/* Dynamic QR Code Section */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center space-x-4">
                <div className="bg-white p-2 rounded-xl shrink-0 flex flex-col items-center">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(fullStudentLink)}`}
                    alt="학생 제출 전용 QR 코드"
                    className="w-20 h-20 rounded border border-slate-200"
                  />
                  <button
                    onClick={() => setIsQrEnlarged(true)}
                    className="mt-1.5 text-[10px] text-indigo-600 font-bold hover:underline flex items-center gap-0.5"
                  >
                    🔍 크게 보기
                  </button>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-indigo-300 flex items-center gap-1">
                    <QrCode className="w-4 h-4 text-amber-400" />
                    학생 스캔 전용 QR 코드
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-snug">
                    스마트폰 카메라로 스캔하면 로그인 없이 <strong>학생 제출 전용 모드</strong>로 직접 연결됩니다.
                  </p>
                  <button
                    onClick={() => setIsQrEnlarged(true)}
                    className="mt-2 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[11px] font-bold transition inline-flex items-center gap-1"
                  >
                    <span>교실 화면(TV/프로젝터) 제시용 크게 보기</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="px-5 py-2 bg-slate-800 text-white font-bold rounded-xl text-xs"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Fullscreen Enlarged QR Code for Classroom Projection */}
      {isQrEnlarged && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl text-center space-y-6 animate-in fade-in zoom-in">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                2026학년도 학생 자기평가서 제출
              </span>
              <button
                onClick={() => setIsQrEnlarged(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900">스마트폰으로 QR 코드를 스캔하세요</h3>
              <p className="text-xs text-slate-500 mt-1">
                카메라 앱을 열어 QR 코드를 비추면 학생 전용 제출 화면으로 이동합니다.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 inline-block shadow-inner">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(fullStudentLink)}`}
                alt="학생 제출 전용 대형 QR 코드"
                className="w-64 h-64 mx-auto rounded-xl shadow-md"
              />
            </div>

            <div className="bg-slate-900 text-white p-3 rounded-2xl text-xs font-medium">
              📱 카메라 스캔 ➔ 1학년 학반/번호/이름 선택 ➔ 과목별 자기평가서 작성 및 제출
            </div>

            <button
              onClick={() => setIsQrEnlarged(false)}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl font-bold text-xs transition"
            >
              화면 닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}