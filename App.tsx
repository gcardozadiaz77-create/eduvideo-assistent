import React, { useState, useRef, useEffect } from 'react';
import { Message, AssistantResponse } from './types';
import { sendMessageToGemini } from './services/geminiService';
import VideoCard from './components/VideoCard';
import LoadingDots from './components/LoadingDots';

// Removing conflicting global declaration
// Accessing window.aistudio via casting to avoid type conflicts with existing definitions

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    checkApiKey();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const checkApiKey = async () => {
    const aiStudio = (window as any).aistudio;
    if (aiStudio && aiStudio.hasSelectedApiKey) {
      const hasKey = await aiStudio.hasSelectedApiKey();
      setHasApiKey(hasKey);
    } else {
      // Fallback for dev environments without the AI Studio wrapper
      setHasApiKey(true); 
    }
  };

  const handleSelectKey = async () => {
    const aiStudio = (window as any).aistudio;
    if (aiStudio && aiStudio.openSelectKey) {
      await aiStudio.openSelectKey();
      // Assume success after dialog interaction as per prompt instructions
      setHasApiKey(true);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !hasApiKey) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response: AssistantResponse = await sendMessageToGemini(userMsg.content);
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.summary,
        structuredResponse: response,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Lo siento, tuve problemas al conectar con la base de conocimientos. Por favor verifica tu conexión o intenta nuevamente.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasApiKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 19l-1 1-1-1-2-2-2-2-2-2-1 1-1-1-1-1-1 1m8-6a2 2 0 012 2v2m-6 4a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Acceso Requerido</h2>
          <p className="text-gray-600 mb-6">
            Para utilizar el Asistente Educativo EduVideo, es necesario configurar una clave API válida de Google Gemini.
          </p>
          <button 
            onClick={handleSelectKey}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Seleccionar API Key
          </button>
          <div className="mt-4 text-xs text-gray-500">
             <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-600">Información sobre facturación</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-blue-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">EduVideo Assistant</h1>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Recursos Educativos Curados</p>
          </div>
        </div>
        <div className="hidden sm:block text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Base de Datos: <span className="font-semibold text-gray-700">Activa</span>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6" id="chat-container">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Welcome Message if empty */}
          {messages.length === 0 && (
            <div className="text-center py-12 px-4">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">¿Qué deseas enseñar hoy?</h3>
              <p className="text-gray-600 mb-8 max-w-lg mx-auto">
                Busco en nuestra base de datos para recomendarte los mejores videos según el área, tema y grado escolar.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {[
                  "Fracciones para grado 5",
                  "Historia de Colombia grado 9",
                  "Verbo To Be para niños",
                  "Introducción a la fotosíntesis"
                ].map((example, i) => (
                  <button 
                    key={i}
                    onClick={() => { setInputText(example); }}
                    className="p-4 bg-white border border-gray-200 rounded-xl text-left hover:border-blue-400 hover:shadow-md transition-all group"
                  >
                    <span className="text-blue-600 font-medium group-hover:text-blue-700 text-sm block mb-1">Ejemplo</span>
                    <span className="text-gray-800 font-medium">{example}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                 <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                   <span className="text-indigo-600 text-xs font-bold">AI</span>
                 </div>
              )}
              
              <div className={`max-w-[90%] sm:max-w-[85%] ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none shadow-md px-5 py-3' : 'w-full'}`}>
                
                {msg.role === 'user' ? (
                  <p className="text-base">{msg.content}</p>
                ) : (
                  <div className="space-y-4">
                    {/* Assistant Summary Bubble */}
                    <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-gray-200 text-gray-800">
                       <p className="text-base leading-relaxed">{msg.content}</p>
                       {msg.structuredResponse?.needsClarification && (
                         <div className="mt-3 bg-amber-50 text-amber-800 px-3 py-2 rounded-lg text-sm flex items-start">
                            <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <span>Nota: Sería útil especificar el grado escolar para obtener resultados más precisos.</span>
                         </div>
                       )}
                    </div>

                    {/* Recommendations Render */}
                    {msg.structuredResponse?.recommendations && msg.structuredResponse.recommendations.length > 0 && (
                      <div className="space-y-4 pl-0 sm:pl-4 mt-2">
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 ml-1">Videos Recomendados</h4>
                        {msg.structuredResponse.recommendations.map((video) => (
                          <VideoCard key={video.videoId} video={video} />
                        ))}
                      </div>
                    )}
                    
                    {/* Alternatives / Footer */}
                    {msg.structuredResponse?.recommendations?.length === 0 && !isLoading && (
                       <div className="bg-gray-100 p-4 rounded-xl text-gray-600 text-sm">
                         No encontré videos exactos para esa búsqueda en la base de datos actual. Intenta ampliar el tema o cambiar el área.
                       </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
               <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-3 mt-1">
                 <span className="text-indigo-600 text-xs font-bold">AI</span>
               </div>
               <LoadingDots />
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t border-gray-200 p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSendMessage} className="relative flex items-center shadow-sm rounded-2xl border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all overflow-hidden bg-gray-50">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ej: Videos de matemáticas para grado 6..."
              className="w-full bg-transparent px-6 py-4 text-gray-800 placeholder-gray-400 focus:outline-none text-base"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className={`absolute right-2 p-2 rounded-xl transition-all ${
                inputText.trim() && !isLoading 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <svg className="w-6 h-6 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-3">
            El asistente utiliza únicamente la base de datos interna. No genera enlaces externos.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;