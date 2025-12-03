import React, { useState } from 'react';
import { QuizData } from '../types';

interface QuizProps {
  data: QuizData;
  onClose: () => void;
}

const Quiz: React.FC<QuizProps> = ({ data, onClose }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === data.questions[currentQuestion].correctAnswerIndex;
    if (isCorrect) setScore(score + 1);
    
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < data.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-inner border border-gray-200 mt-4 animate-fadeIn">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Resultados del Cuestionario</h3>
        <div className="text-center mb-6">
          <div className="text-5xl font-bold text-blue-600 mb-2">{score} / {data.questions.length}</div>
          <p className="text-gray-600">
            {score === data.questions.length ? '¡Excelente trabajo! 🌟' : 
             score >= data.questions.length / 2 ? '¡Buen intento! 👍' : 'Sigue practicando 💪'}
          </p>
        </div>
        <button 
          onClick={onClose}
          className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
        >
          Cerrar Cuestionario
        </button>
      </div>
    );
  }

  const question = data.questions[currentQuestion];

  return (
    <div className="bg-white p-6 rounded-lg shadow-inner border border-blue-100 mt-4 animate-fadeIn">
      <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          Pregunta {currentQuestion + 1} de {data.questions.length}
        </span>
        <span className="text-xs text-gray-400">Puntuación: {score}</span>
      </div>

      <h4 className="text-lg font-medium text-gray-900 mb-6">{question.question}</h4>

      <div className="space-y-3 mb-6">
        {question.options.map((option, idx) => {
          let optionClass = "w-full text-left p-3 rounded-lg border transition-all duration-200 text-sm ";
          
          if (isAnswered) {
             if (idx === question.correctAnswerIndex) {
                 optionClass += "bg-green-100 border-green-500 text-green-800";
             } else if (idx === selectedOption) {
                 optionClass += "bg-red-100 border-red-500 text-red-800";
             } else {
                 optionClass += "bg-gray-50 border-gray-200 text-gray-400 opacity-50";
             }
          } else {
             if (selectedOption === idx) {
                 optionClass += "bg-blue-50 border-blue-500 text-blue-800 shadow-sm";
             } else {
                 optionClass += "bg-white border-gray-200 hover:bg-gray-50 hover:border-blue-300 text-gray-700";
             }
          }

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={isAnswered}
              className={optionClass}
            >
              <div className="flex items-center">
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 text-xs font-bold ${
                    isAnswered && idx === question.correctAnswerIndex ? 'bg-green-500 border-green-500 text-white' :
                    isAnswered && idx === selectedOption ? 'bg-red-500 border-red-500 text-white' :
                    selectedOption === idx ? 'bg-blue-500 border-blue-500 text-white' : 
                    'border-gray-300 text-gray-500'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                {option}
              </div>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mb-4 bg-blue-50 p-3 rounded text-sm text-blue-800">
           <strong>Explicación:</strong> {question.explanation}
        </div>
      )}

      <div className="flex justify-end">
        {!isAnswered ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selectedOption === null}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              selectedOption !== null 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Comprobar
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            {currentQuestion < data.questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;