import React, { useState, useEffect } from 'react';
import {
  User, Heart, Activity, Thermometer, Plus,
  FileText, CheckCircle, LogOut, TestTube, Syringe, Pill,
  Mic, StopCircle, Sparkles, Zap, X, Cpu, MessageSquare,
  ChevronRight, Trash2, Minimize2
} from 'lucide-react';

// --- CONSTANTES Y DATOS ESTÁTICOS ---

const PATIENT_DATA = {
  name: "JOHANNA ANDREA PÉREZ GONZÁLEZ",
  alias: "Johanna",
  age: "46 años 7 meses",
  sex: "Mujer",
  category: "C4",
  box: "Box Urgencia 1",
  vitals: { bp: "120/80", hr: "80", temp: "36.7°", sat: "99%" } // Signos vitales normales según el relato
};

const INITIAL_DIALOGUE = [
  {
    "speaker": "DOCTOR",
    "text": "Hola Johanna. Cuénteme, ¿por qué vino hoy?"
  },
  {
    "speaker": "PACIENTE",
    "text": "Hola doctor. Es que llevo una tos que no se me quita y me duele el pecho al toser."
  },
  {
    "speaker": "DOCTOR",
    "text": "Entiendo. ¿Hace cuánto tiempo está con esta tos?"
  },
  {
    "speaker": "PACIENTE",
    "text": "Empecé hace 3 días exactos."
  },
  {
    "speaker": "DOCTOR",
    "text": "¿Y la tos es seca o bota algo?"
  },
  {
    "speaker": "PACIENTE",
    "text": "Boto flema, es como de color amarillo verdoso."
  },
  {
    "speaker": "DOCTOR",
    "text": "¿Ha tenido fiebre medida con termómetro?"
  },
  {
    "speaker": "PACIENTE",
    "text": "Sí, ayer en la noche tuve 37,8. Pero hoy ya estoy normal."
  },
  {
    "speaker": "DOCTOR",
    "text": "Bien, la voy a examinar. Respire profundo... bote el aire... Otra vez... Perfecto. Johanna, al escuchar sus pulmones está claro. Su diagnóstico es una Bronquitis Aguda."
  },
  {
    "speaker": "PACIENTE",
    "text": "¿Es grave doctor? ¿Necesito antibióticos?"
  },
  {
    "speaker": "DOCTOR",
    "text": "No, tranquila. Es viral, así que no usaremos antibióticos. Le voy a dejar tratamiento para los síntomas."
  },
  {
    "speaker": "PACIENTE",
    "text": "Bueno doctor, ¿qué tomo?"
  },
  {
    "speaker": "DOCTOR",
    "text": "Anote bien. Primero, Paracetamol de 500 miligramos. Se va a tomar 1 comprimido cada 8 horas por 3 días para el malestar."
  },
  {
    "speaker": "PACIENTE",
    "text": "Ok, Paracetamol 500, uno cada 8 horas por 3 días."
  },
  {
    "speaker": "DOCTOR",
    "text": "Exacto. Y para la tos le dejaré Ambroxol jarabe. Tome 5 ml cada 8 horas por 5 días. Y tome harta agua."
  },
  {
    "speaker": "PACIENTE",
    "text": "Muchas gracias, doctor."
  }
];
const INITIAL_STRUCTURED_DATA = {
  anamnesis: {
    // La IA redacta basándose literalmente en lo dicho: Tos, dolor de pecho, flema, fiebre ayer.
    history: "Paciente consulta por tos de 3 días de evolución y dolor torácico al toser. Refiere expectoración de color amarillo verdoso. Reporta fiebre de 37.8°C la noche anterior, actualmente afebril. Al examen pulmonar se auscultan ruidos bronquiales claros.",
  },
  diagnosis: {
    code: "J20.9", // Código CIE-10 para Bronquitis Aguda (la IA lo asocia al nombre dado por el Dr.)
    name: "Bronquitis Aguda",
    state: "Confirmado"
  },
  indication: {
    itemType: "FARMACO",
    name: "Paracetamol 500mg",
    details: "1 comprimido cada 8 horas por 3 días",
    obs: "Para el malestar general."
  },
  recipe: {
    // Como el código de demo maneja una receta en la animación, ponemos el jarabe aquí
    type: "Interna",
    drug: "Ambroxol Jarabe",
    dose: "5 ml",
    frequency: "8",
    days: "5"
  }
};
// --- COMPONENTES AUXILIARES (Definidos fuera para evitar re-renders) ---

const TypewriterInput = ({ value, isTyping, onComplete, className, placeholder, isTextArea = false }: any) => {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (isTyping && value) {
      setDisplay("");
      let i = 0;
      const typeChar = () => {
        if (i < value.length) {
          setDisplay(prev => value.substring(0, i + 1));
          i++;
          setTimeout(typeChar, Math.random() * 5 + 2); // Un poco más rápido para la demo
        } else {
          if (onComplete) onComplete();
        }
      };
      typeChar();
    } else {
      setDisplay(value || "");
    }
  }, [isTyping, value]);

  const Component = isTextArea ? 'textarea' : 'input';
  return (
    <Component
      className={`${className} transition-colors duration-200 ${isTyping ? 'bg-yellow-50 border-yellow-400' : ''}`}
      value={display}
      readOnly={isTyping}
      onChange={() => { }}
      placeholder={placeholder}
    />
  );
};

const Header = () => (
  <div className="bg-[#004B8D] text-white p-2 flex justify-between items-center shadow-md relative z-10">
    <div className="flex items-center gap-4">
      <div className="w-1 bg-cyan-400 h-12 rounded-r-lg"></div>
      <div>
        <h1 className="text-xl font-bold uppercase">{PATIENT_DATA.name}</h1>
        <p className="text-sm text-gray-300">
          {PATIENT_DATA.alias} | {PATIENT_DATA.age} | <span className="bg-[#8DC63F] px-1 font-bold rounded text-xs text-white">{PATIENT_DATA.category}</span>
        </p>
        <p className="text-xs text-cyan-300">En box: {PATIENT_DATA.box}</p>
      </div>
    </div>
    <div className="flex gap-6 mr-8">
      {Object.entries(PATIENT_DATA.vitals).map(([k, v]) => (
        <div key={k} className="text-center">
          <p className="text-xs uppercase text-gray-400">{k}</p>
          <span className="text-xl font-bold">{v}</span>
        </div>
      ))}
    </div>
  </div>
);

const Navigator = ({ onAddClick }: { onAddClick: () => void }) => (
  <div className="bg-gray-100 border-b border-gray-300 p-1 flex justify-between items-center sticky top-0 z-10">
    <div className="flex gap-1 overflow-x-auto no-scrollbar">
      {['Antecedentes', 'Admisión', 'Signos Vit.', 'Anamnesis', 'Diagnóstico', 'Indicaciones', 'Recetas'].map((tab, idx) => (
        <button key={idx} className={`px-4 py-2 text-sm font-medium rounded-t-lg ${idx === 3 ? 'bg-white border-t-2 border-cyan-500 text-gray-700' : 'text-gray-500 hover:bg-gray-200'}`}>{tab}</button>
      ))}
    </div>
    <div className="relative">
      <button
        onClick={onAddClick}
        className="flex items-center gap-2 px-4 py-2 font-bold text-sm bg-[#F58220] text-white hover:bg-orange-600 rounded shadow-sm"
      >
        <Plus className="w-4 h-4" /> AGREGAR ÍTEM
      </button>
    </div>
  </div>
);

// --- COMPONENTE PRINCIPAL ---

const IntegratedRayenAmanuMed = () => {
  // Estados Rayen
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [clinicalRecord, setClinicalRecord] = useState({
    anamnesis: null as any,
    diagnoses: [] as any[],
    indications: [] as any[],
    recipes: [] as any[]
  });

  // Estados AmanuMed
  const [amanuStep, setAmanuStep] = useState<'IDLE' | 'RECORDING' | 'PROCESSING' | 'REVIEW' | 'INJECTING' | 'COMPLETED'>('IDLE');
  const [reviewTab, setReviewTab] = useState<'TRANSCRIPT' | 'DATA'>('DATA');
  const [structuredData, setStructuredData] = useState(INITIAL_STRUCTURED_DATA);
  const [dialogue] = useState(INITIAL_DIALOGUE);
  const [audioLevel, setAudioLevel] = useState(10);

  // Estados de UI Copilot (Menos invasivo)
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  // Estados de Inyección
  const [injectionPhase, setInjectionPhase] = useState<string | null>(null);
  const [isTypingField, setIsTypingField] = useState(false);

  // Efecto de Audio
  useEffect(() => {
    if (amanuStep === 'RECORDING') {
      const interval = setInterval(() => setAudioLevel(Math.random() * 100), 100);
      return () => clearInterval(interval);
    }
  }, [amanuStep]);

  // ORQUESTADOR DE INYECCIÓN
  const startInjection = async () => {
    setAmanuStep('INJECTING');
    setIsSidebarMinimized(true); // Minimizar automáticamente al inyectar para ver la magia

    // 1. Anamnesis
    setInjectionPhase('anamnesis');
    setActiveModal('anamnesis');
    setIsTypingField(true);
    await new Promise(r => setTimeout(r, 1500));
    handleSave('anamnesis', structuredData.anamnesis);
    setIsTypingField(false);
    await new Promise(r => setTimeout(r, 600));

    // 2. Diagnóstico
    setInjectionPhase('diagnosis');
    setActiveModal('diagnosis');
    setIsTypingField(true);
    await new Promise(r => setTimeout(r, 1500));
    handleSave('diagnoses', structuredData.diagnosis);
    setIsTypingField(false);
    await new Promise(r => setTimeout(r, 600));

    // 3. Indicación
    setInjectionPhase('indication');
    setActiveModal('indications');
    setIsTypingField(true);
    await new Promise(r => setTimeout(r, 2000));
    handleSave('indications', structuredData.indication);
    setIsTypingField(false);
    await new Promise(r => setTimeout(r, 600));

    // 4. Receta
    setInjectionPhase('recipe');
    setActiveModal('recipe');
    setIsTypingField(true);
    await new Promise(r => setTimeout(r, 1500));
    handleSave('recipes', structuredData.recipe);
    setIsTypingField(false);

    setInjectionPhase(null);
    setAmanuStep('COMPLETED');
    setIsSidebarMinimized(false); // Mostrar resultado final
  };

  const handleSave = (type: string, data: any) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const date = new Date().toLocaleDateString();
    const finalData = { ...data, timestamp, date };

    if (type === 'anamnesis') {
      setClinicalRecord(prev => ({ ...prev, anamnesis: finalData }));
    } else {
      // @ts-ignore
      setClinicalRecord(prev => ({ ...prev, [type]: [...prev[type], finalData] }));
    }
    setActiveModal(null);
  };

  // Función para reiniciar totalmente
  const handleReset = () => {
    setAmanuStep('IDLE');
    setClinicalRecord({ anamnesis: null, diagnoses: [], indications: [], recipes: [] });
    setIsSidebarMinimized(false);
    // Nota: No limpiamos structuredData ni dialogue porque es mock para la demo
  };

  // Lógica de expansión de sidebar
  const isExpanded = (amanuStep !== 'IDLE' && !isSidebarMinimized) || (amanuStep !== 'IDLE' && isSidebarHovered);

  return (
    <div className="font-sans text-gray-800 bg-gray-200 min-h-screen relative overflow-hidden">
      <Header />
      <Navigator onAddClick={() => { }} />

      {/* TIMELINE AREA */}
      <div className="p-4 space-y-4 pb-20 max-w-5xl mx-auto">
        {/* Vital Signs Card */}
        <div className="bg-white p-4 rounded border border-gray-200 shadow-sm flex items-center gap-6">
          <div className="bg-[#8DC63F] text-white w-20 h-14 flex items-center justify-center text-3xl font-bold rounded shadow">C4</div>
          <div className="flex-1 grid grid-cols-5 gap-4 text-center divide-x">
            <div><span className="text-xs text-gray-400">PA</span><span className="font-bold block">120/80</span></div>
            <div><span className="text-xs text-gray-400">FC</span><span className="font-bold block">92</span></div>
            <div><span className="text-xs text-gray-400">TEMP</span><span className="font-bold block">38.5</span></div>
            <div><span className="text-xs text-gray-400">SAT</span><span className="font-bold block">98%</span></div>
          </div>
        </div>

        {/* Empty State */}
        {!clinicalRecord.anamnesis && (
          <div className="h-64 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400">
            <Activity size={48} className="mb-2 opacity-30" />
            <p>Esperando ingreso de datos...</p>
          </div>
        )}

        {/* Records */}
        {clinicalRecord.anamnesis && (
          <div className="bg-white p-4 border-l-4 border-cyan-500 shadow-sm rounded animate-slideDown">
            <h3 className="text-cyan-600 font-bold border-b pb-2 mb-2">Anamnesis</h3>
            <p className="text-gray-700">{clinicalRecord.anamnesis.history}</p>
          </div>
        )}
        {clinicalRecord.diagnoses.map((d, i) => (
          <div key={i} className="bg-white p-4 border-l-4 border-yellow-500 shadow-sm rounded animate-slideDown">
            <h3 className="text-cyan-600 font-bold border-b pb-2 mb-2">Diagnóstico</h3>
            <p className="font-bold">{d.code} - {d.name}</p>
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 rounded-full">{d.state}</span>
          </div>
        ))}
        {clinicalRecord.indications.map((d, i) => (
          <div key={i} className="bg-white p-4 border-l-4 border-purple-500 shadow-sm rounded animate-slideDown">
            <h3 className="text-cyan-600 font-bold border-b pb-2 mb-2">Indicación Farmacológica</h3>
            <p className="font-bold">{d.name}</p>
            <p className="text-sm">{d.details}</p>
          </div>
        ))}
        {clinicalRecord.recipes.map((d, i) => (
          <div key={i} className="bg-white p-4 border-l-4 border-green-500 shadow-sm rounded animate-slideDown">
            <h3 className="text-cyan-600 font-bold border-b pb-2 mb-2">Receta Interna</h3>
            <p className="font-bold">{d.drug}</p>
            <p className="text-sm">{d.dose} (x{d.days} días)</p>
          </div>
        ))}
      </div>

      {/* AMANUMED SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full bg-slate-900 shadow-2xl transition-all duration-300 ease-in-out z-50 flex flex-col border-l border-slate-700
        ${(amanuStep === 'IDLE') ? 'w-16' : (isExpanded ? 'w-[450px]' : 'w-16')}
        `}
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
      >
        {/* Header Sidebar */}
        <div className="h-16 flex items-center justify-between px-4 bg-slate-800 border-b border-slate-700 shrink-0 overflow-hidden">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ${amanuStep === 'RECORDING' ? 'bg-rose-500 animate-pulse' : 'bg-blue-600'}`}>
              {amanuStep === 'RECORDING' ? <Mic size={16} className="text-white" /> : <Zap size={16} className="text-white" />}
            </div>
            {/* Texto solo visible si expandido */}
            <div className={`font-bold text-white tracking-wide transition-opacity duration-200 whitespace-nowrap ${(amanuStep === 'IDLE' || !isExpanded) ? 'opacity-0 w-0' : 'opacity-100'}`}>
              AmanuMed Copilot
            </div>
          </div>

          {/* Controles de Ventana */}
          {amanuStep !== 'IDLE' && isExpanded && (
            <div className="flex items-center gap-1">
              {/* Botón Cancelar/Reiniciar */}
              <button onClick={handleReset} className="p-1.5 rounded-full text-slate-400 hover:text-red-400 hover:bg-slate-700/50 transition-colors" title="Cancelar y Reiniciar">
                <Trash2 size={16} />
              </button>
              {/* Botón Minimizar */}
              <button onClick={() => setIsSidebarMinimized(true)} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors" title="Minimizar">
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Content IDLE */}
        {amanuStep === 'IDLE' && (
          <div className="flex flex-col items-center pt-8 gap-4">
            <button onClick={() => { setAmanuStep('RECORDING'); setIsSidebarMinimized(false); }} className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors text-white" title="Iniciar">
              <Mic size={20} />
            </button>
          </div>
        )}

        {/* Content RECORDING */}
        {amanuStep === 'RECORDING' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
            {isExpanded ? (
              <>
                <div className="flex items-end gap-1 h-16 mb-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-2 bg-rose-500 rounded-t" style={{ height: `${Math.random() * 40 + 10}px`, opacity: Math.random() }}></div>
                  ))}
                </div>
                <h3 className="text-white text-xl font-light mb-2">Escuchando...</h3>
                <p className="text-slate-400 text-sm mb-8">Detectando entidades médicas en tiempo real.</p>
                <button onClick={() => { setAmanuStep('PROCESSING'); setTimeout(() => setAmanuStep('REVIEW'), 1500); }} className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-transform active:scale-95">
                  <StopCircle size={20} /> Finalizar
                </button>
              </>
            ) : (
              <div className="animate-pulse w-2 h-2 bg-rose-500 rounded-full"></div>
            )}
          </div>
        )}

        {/* Content PROCESSING */}
        {amanuStep === 'PROCESSING' && (
          <div className="flex-1 flex flex-col items-center justify-center">
            <Sparkles className="text-cyan-400 animate-spin mb-4" size={isExpanded ? 48 : 24} />
            {isExpanded && <span className="text-white">Procesando...</span>}
          </div>
        )}

        {/* Content REVIEW */}
        {amanuStep === 'REVIEW' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {isExpanded ? (
              <>
                <div className="flex border-b border-slate-700 bg-slate-800 shrink-0">
                  <button onClick={() => setReviewTab('DATA')} className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 ${reviewTab === 'DATA' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:text-white'}`}>
                    <Cpu size={14} /> Datos
                  </button>
                  <button onClick={() => setReviewTab('TRANSCRIPT')} className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 ${reviewTab === 'TRANSCRIPT' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:text-white'}`}>
                    <MessageSquare size={14} /> Transcripción
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-900 relative">
                  {reviewTab === 'TRANSCRIPT' ? (
                    <div className="p-4 space-y-4">
                      <div className="text-center text-xs text-slate-500 mb-2">10:42 AM</div>
                      {dialogue.map((msg, i) => (
                        <div key={i} className={`flex flex-col ${msg.speaker === 'DOCTOR' ? 'items-end' : 'items-start'}`}>
                          <div className={`max-w-[90%] rounded-2xl p-3 text-sm leading-relaxed 
                             ${msg.speaker === 'DOCTOR'
                              ? 'bg-blue-600/20 text-blue-100 rounded-tr-none border border-blue-500/30'
                              : 'bg-slate-800 text-slate-300 rounded-tl-none border border-slate-700'
                            }`}>
                            <p className="text-[10px] font-bold opacity-50 mb-1 uppercase tracking-wide flex items-center gap-1">
                              {msg.speaker === 'DOCTOR' ? <User size={10} /> : <User size={10} />}
                              {msg.speaker}
                            </p>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4 p-4">
                      <div className="bg-slate-800 p-3 rounded border border-slate-700 group hover:border-blue-500/50 transition-colors">
                        <label className="text-xs font-bold text-blue-400 uppercase mb-2 flex items-center gap-2">
                          <FileText size={12} /> Anamnesis
                        </label>
                        <textarea
                          value={structuredData.anamnesis.history}
                          onChange={(e) => setStructuredData({ ...structuredData, anamnesis: { ...structuredData.anamnesis, history: e.target.value } })}
                          className="w-full bg-slate-900 text-slate-300 text-sm p-2 rounded border border-slate-700 focus:border-blue-500 outline-none h-32 resize-none leading-relaxed"
                        />
                      </div>
                      <div className="bg-slate-800 p-3 rounded border border-slate-700">
                        <label className="text-xs font-bold text-yellow-500 uppercase mb-2 flex items-center gap-2"><Activity size={12} /> Diagnóstico</label>
                        <input
                          value={structuredData.diagnosis.name}
                          className="w-full bg-slate-900 text-slate-300 text-sm p-2 rounded border border-slate-700 mb-2"
                          onChange={(e) => setStructuredData({ ...structuredData, diagnosis: { ...structuredData.diagnosis, name: e.target.value } })}
                        />
                      </div>
                      <div className="bg-slate-800 p-3 rounded border border-slate-700">
                        <label className="text-xs font-bold text-purple-400 uppercase mb-2 flex items-center gap-2"><Pill size={12} /> Indicaciones</label>
                        <input value={structuredData.indication.name} className="w-full bg-slate-900 text-slate-300 text-sm p-2 rounded border border-slate-700 mb-2" readOnly />
                        <input value={structuredData.indication.details} className="w-full bg-slate-900 text-slate-300 text-sm p-2 rounded border border-slate-700" readOnly />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-slate-700 bg-slate-800 shrink-0">
                  <button
                    onClick={startInjection}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <Zap size={18} fill="currentColor" /> INYECTAR EN RAYEN
                  </button>
                </div>
              </>
            ) : (
              /* Vista Colapsada (Review) */
              <div className="flex flex-col items-center pt-8 gap-4 opacity-50">
                <Cpu size={20} className="text-blue-400" />
              </div>
            )}
          </div>
        )}

        {/* Content INJECTING */}
        {amanuStep === 'INJECTING' && isExpanded && (
          <div className="flex-1 flex flex-col p-6">
            <h3 className="text-white font-bold mb-6">Operando Sistema Rayen...</h3>
            <div className="space-y-6">
              {[
                { id: 'anamnesis', label: 'Redactando Anamnesis' },
                { id: 'diagnosis', label: 'Ingresando Diagnóstico' },
                { id: 'indication', label: 'Creando Indicaciones' },
                { id: 'recipe', label: 'Emitiendo Receta' },
              ].map((step, i) => (
                <div key={step.id} className="relative pl-8">
                  <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 
                       ${injectionPhase === step.id ? 'border-blue-500 bg-blue-500 animate-pulse' :
                      (clinicalRecord.recipes.length > 0 && i < 4) || (clinicalRecord.indications.length > 0 && i < 3) || (clinicalRecord.diagnoses.length > 0 && i < 2) || (clinicalRecord.anamnesis && i < 1)
                        ? 'border-green-500 bg-green-500' : 'border-slate-600 bg-slate-800'}
                     `}></div>
                  <p className={`text-sm ${injectionPhase === step.id ? 'text-blue-400 font-bold' : 'text-slate-400'}`}>{step.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content COMPLETED */}
        {amanuStep === 'COMPLETED' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
            {isExpanded ? (
              <>
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="text-green-500" size={40} />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">¡Listo!</h3>
                <p className="text-slate-400 text-sm mb-8">Datos guardados.</p>
                <button onClick={handleReset} className="text-blue-400 hover:text-white underline text-sm">Nueva atención</button>
              </>
            ) : (
              <CheckCircle className="text-green-500" size={24} />
            )}
          </div>
        )}
      </div>

      {/* MODALES "FANTASMA" (Inlined) */}

      {activeModal === 'anamnesis' && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center animate-fadeIn">
          <div className="bg-white w-[800px] h-[500px] rounded shadow-xl flex flex-col">
            <div className="bg-[#009FE3] text-white p-3 font-bold flex justify-between">
              <span>Anamnesis</span>
              <span className="text-xs bg-blue-700 px-2 py-1 rounded animate-pulse">🤖 IA Escribiendo...</span>
            </div>
            <div className="p-6 space-y-4 flex-1">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4" /> <span className="font-bold text-gray-700">Violencia de género</span>
              </label>
              <div>
                <label className="block text-cyan-600 font-bold mb-2">Historia de la enfermedad actual</label>
                <TypewriterInput
                  isTextArea
                  value={structuredData.anamnesis.history}
                  isTyping={isTypingField}
                  className="w-full h-64 border border-gray-300 rounded p-4 text-gray-800 text-lg leading-relaxed focus:ring-2 focus:ring-cyan-500 outline-none resize-none"
                />
              </div>
            </div>
            <div className="p-4 border-t bg-gray-50 flex justify-end">
              <button className="bg-[#F58220] text-white px-6 py-2 rounded font-bold uppercase shadow">Guardar</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'diagnosis' && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center animate-fadeIn">
          <div className="bg-white w-[600px] rounded shadow-xl overflow-hidden">
            <div className="bg-[#009FE3] text-white p-3 font-bold flex justify-between">
              <span>Agregar Diagnóstico</span>
              <span className="text-xs bg-blue-700 px-2 py-1 rounded animate-pulse">🤖 IA Escribiendo...</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex gap-4">
                <div className="w-1/4">
                  <label className="text-gray-600 text-sm">CIE-10</label>
                  <TypewriterInput value={structuredData.diagnosis.code} isTyping={isTypingField} className="w-full border p-2 rounded bg-gray-50 font-mono font-bold" />
                </div>
                <div className="flex-1">
                  <label className="text-gray-600 text-sm">Diagnóstico</label>
                  <TypewriterInput value={structuredData.diagnosis.name} isTyping={isTypingField} className="w-full border p-2 rounded bg-gray-50" />
                </div>
              </div>
              <div>
                <label className="text-gray-600 text-sm">Estado</label>
                <select className="w-full border p-2 rounded" value={structuredData.diagnosis.state} onChange={() => { }}>
                  <option>Confirmado</option>
                </select>
              </div>
              <button className="w-full bg-[#F58220] text-white py-2 rounded font-bold uppercase mt-4">Guardar y Agregar</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'indications' && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center animate-fadeIn">
          <div className="bg-white w-[700px] rounded shadow-xl overflow-hidden">
            <div className="bg-[#009FE3] text-white p-3 font-bold flex justify-between">
              <span>Indicaciones</span>
              <span className="text-xs bg-blue-700 px-2 py-1 rounded animate-pulse">🤖 IA Escribiendo...</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex border-b mb-4"><button className="px-4 py-2 border-b-2 border-[#F58220] font-bold text-[#F58220]">FÁRMACO</button></div>
              <div>
                <label className="text-gray-600 text-sm">Fármaco</label>
                <TypewriterInput value={structuredData.indication.name} isTyping={isTypingField} className="w-full border p-2 rounded bg-yellow-50" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-gray-600 text-sm">Detalle Dosis</label>
                  <TypewriterInput value={structuredData.indication.details} isTyping={isTypingField} className="w-full border p-2 rounded" />
                </div>
              </div>
              <div>
                <label className="text-gray-600 text-sm">Observaciones</label>
                <TypewriterInput value={structuredData.indication.obs} isTyping={isTypingField} className="w-full border p-2 rounded" />
              </div>
              <button className="w-full bg-[#F58220] text-white py-2 rounded font-bold uppercase mt-4">Guardar Indicación</button>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'recipe' && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center animate-fadeIn">
          <div className="bg-white w-[600px] rounded shadow-xl overflow-hidden">
            <div className="bg-[#009FE3] text-white p-3 font-bold flex justify-between">
              <span>Receta de Alta</span>
              <span className="text-xs bg-blue-700 px-2 py-1 rounded animate-pulse">🤖 IA Escribiendo...</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex gap-2 mb-4"><span className="bg-[#F58220] text-white px-3 py-1 rounded text-xs font-bold">INTERNA</span></div>
              <TypewriterInput value={structuredData.recipe.drug} isTyping={isTypingField} className="w-full border p-2 rounded mb-2" placeholder="Fármaco" />
              <div className="flex gap-2">
                <TypewriterInput value={structuredData.recipe.dose} isTyping={isTypingField} className="w-1/3 border p-2 rounded" placeholder="Dosis" />
                <TypewriterInput value={structuredData.recipe.frequency} isTyping={isTypingField} className="w-1/3 border p-2 rounded" placeholder="Frecuencia" />
                <TypewriterInput value={structuredData.recipe.days} isTyping={isTypingField} className="w-1/3 border p-2 rounded" placeholder="Días" />
              </div>
              <button className="w-full bg-[#F58220] text-white py-2 rounded font-bold uppercase mt-4">Emitir Receta</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default IntegratedRayenAmanuMed;