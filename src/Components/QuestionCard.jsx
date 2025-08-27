import { useState, useEffect } from "react";
import {
    ChevronRight,
    Clock,
    CheckCircle,
    XCircle,
    ChevronLeft,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import QuizResult from "./QuizResult";
import Skeleton from "react-loading-skeleton";

export default function QuestionCard() {
    const { quizId } = useParams();
    const [quizState, setQuizState] = useState("in-progress");
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [selectedAnswers, setSelectedAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isTimerActive, setIsTimerActive] = useState(true);
    const [totalTime, setTotalTime] = useState(0);
    const [result, setResult] = useState(null);
    const [order, setOrder] = useState(1);
    const navigate=useNavigate()
    const TOTAL_TIME = 30;

    const fetchCurrentQuestion = async () => {
        try {
            const res = await axios.get(
                `http://localhost:8080/quiz-attempts/${quizId}/current-question`, { withCredentials: true }
            );
            const data = res.data;
            if (!data) {
                setQuizState("results");
            } else {
                setCurrentQuestion(data);
                setTotalTime(data.tempsparquestion);
                setSelectedAnswers([]);
                const startTime = new Date(data.tempsrestant).getTime();
                const elapsed = Math.floor((Date.now() - startTime) / 1000);
                const diff = Math.max(0, TOTAL_TIME - elapsed);
                setTimeLeft(diff);
                setIsTimerActive(true);
            }
        } catch (error) {
            toast.error("Erreur chargement question");
            navigate('/')
        }
    };

    const fetchResult = async () => {
        try {
            const res = await axios.get(
                `http://localhost:8080/quiz-attempts/${quizId}/result?order=${order}`, { withCredentials: true }
            );
            setResult(res.data);
        } catch (err) {
            toast.error("Erreur chargement résultat");
            navigate('/')
        }
    };
    useEffect(() => {
        setQuizState("in-progress");
        setOrder(1);
        setCurrentQuestion(null); 
    }, [quizId]);

    useEffect(() => {
        if (quizState === "in-progress") {
            fetchCurrentQuestion();
        } else {
            fetchResult();
        }
    }, [quizId, quizState, order]);

    useEffect(() => {
        if (timeLeft === null || quizState !== "in-progress") return;
        const interval = setInterval(() => {
            if (isTimerActive && timeLeft > 0) {
                setTimeLeft((prev) => prev - 1);
            } else if (timeLeft === 0 && currentQuestion) {
                handleSubmitAnswer();
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [timeLeft, isTimerActive, currentQuestion, quizState]);

    const handleAnswerChange = (id, checked) => {
        if (checked) {
            setSelectedAnswers((prev) => [...prev, id]);
        } else {
            setSelectedAnswers((prev) => prev.filter((i) => i !== id));
        }
    };

    const handleSubmitAnswer = async () => {
        try {
            const res = await axios.post(
                `http://localhost:8080/quiz-attempts/${quizId}/submit`, { reponses: selectedAnswers }, { withCredentials: true }
            );
            if (!res.data) {
                setQuizState("results");
            } else {
                const data = res.data;
                setCurrentQuestion(data);
                setSelectedAnswers([]);
                setTotalTime(data.tempsparquestion);
                const startTime = new Date(data.tempsrestant).getTime();
                const elapsed = Math.floor((Date.now() - startTime) / 1000);
                const diff = Math.max(0, TOTAL_TIME - elapsed);
                setTimeLeft(diff);
                setIsTimerActive(true);
            }
        } catch (error) {
            console.error("Erreur soumission:", error);
        }
    };

    if (quizState === "in-progress") {
    if (!currentQuestion) {
        return (null);
    }
    console.log(currentQuestion)
    const timerPercentage = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;
    const isTimeRunningOut = timeLeft <= 10;
    const hasSelectedAnswers = selectedAnswers.length > 0;
    const isLast = currentQuestion.ordre === currentQuestion.totalquestion;
    const totalQuestions = currentQuestion.totalquestion;

    return (
      <div className="bg-transparent flex items-center justify-center font-sans">
        <div className="max-w-3xl w-full bg-white shadow-2xl rounded-2xl p-6 flex flex-col h-fit">
          <div className="shrink-0">
            <h1 className="text-center text-3xl font-bold text-gray-800 mb-1">
              Quiz de Connaissances
            </h1>
            <p className="text-center text-gray-500">Testez vos compétences !</p>
            <div className="flex gap-2 mt-6">
              {Array.from({ length: totalQuestions }, (_, i) => {
                const questionNumber = i + 1;
                let barClass = "bg-gray-200";
                if (questionNumber < currentQuestion?.ordre) {
                  barClass = "bg-blue-600";
                } else if (questionNumber === currentQuestion?.ordre) {
                  barClass = "bg-blue-400 animate-pulse";
                }
                return (
                  <div
                    key={i}
                    className={`h-2 rounded-full flex-1 transition-colors duration-500 ${barClass}`}
                  ></div>
                );
              })}
            </div>
          </div>

          {/* Infos */}
          <div className="shrink-0 flex justify-between items-center text-sm text-gray-600 border-t border-b border-gray-100 py-2">
            <div className="font-semibold">
              Question{" "}
              <span className="text-blue-600 font-bold">
                {currentQuestion?.ordre ?? "-"}
              </span>{" "}
              sur <span className="font-bold">{totalQuestions}</span>
            </div>
            <div
              className={`flex items-center gap-2 transition-colors duration-300 ${
                isTimeRunningOut ? "text-red-500" : "text-gray-600"
              }`}
            >
              <Clock className="w-5 h-5" />
              <span className="font-mono font-semibold text-lg">
                {timeLeft ?? "-"}s
              </span>
            </div>
          </div>

          {/* Corps question */}
          <div className="flex-1 overflow-y-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              {currentQuestion?.texte || ""}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion?.reponses?.map((r) => (
                <label
                  key={r.id}
                  className={`group flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200
                    ${selectedAnswers.includes(r.id)
                      ? "border-blue-500 bg-blue-50 shadow-md"
                      : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={selectedAnswers.includes(r.id)}
                    onChange={(e) => handleAnswerChange(r.id, e.target.checked)}
                  />
                  <div className="w-6 h-6 mr-4 flex-shrink-0 border-2 border-gray-300 rounded-md flex items-center justify-center transition-all duration-200 group-hover:border-blue-400 peer-checked:bg-blue-600 peer-checked:border-blue-600">
                    <CheckCircle className="w-4 h-4 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100" />
                  </div>
                  <span className="text-gray-700 group-hover:text-gray-900">
                    {r?.texte || ""}
                  </span>
                </label>
              )) || null}
            </div>
          </div>

          {/* Bouton */}
          <div className="shrink-0 flex justify-end items-center pt-4 border-t border-gray-100">
            <button
              onClick={handleSubmitAnswer}
              disabled={!hasSelectedAnswers}
              className="flex items-center gap-4 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 transform hover:scale-105"
            >
              {isLast ? (
                <>
                  <CheckCircle className="w-3 h-3" />
                  Soumettre le Quiz
                </>
              ) : (
                <>
                  Question Suivante
                  <ChevronRight className="w-3 h-3" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <QuizResult result={result} order={order} setOrder={setOrder}></QuizResult>
    );
  }}