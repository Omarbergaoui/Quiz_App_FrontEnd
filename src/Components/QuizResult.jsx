import { useState } from "react";


export default function QuizResult({ result, order, setOrder }) {
    const [showUserResponses, setShowUserResponses] = useState(true);

    if (!result) {
        return null;
    }

    const { score, totalQuestions,correctReponse, questionResultDto: question } = result;
    const userResponseIds = question.userreponses?.reponses || [];
    const correctResponseIds = question.reponses.filter(r => r.isCorrect).map(r => r.id);


    const isCurrentQuestionCorrect = userResponseIds.length === correctResponseIds.length &&userResponseIds.every(id => correctResponseIds.includes(id));
    const scorePercentage = totalQuestions > 0 ? Math.round((score / correctReponse) * 100) : 0;
    const incorrectAnswers = correctReponse - score;

    const getScoreColor = (percent) => {
        if (percent >= 80) return "text-green-600";
        if (percent >= 50) return "text-yellow-600";
        return "text-red-600";
    };

    const getScoreBg = (percent) => {
        if (percent >= 80) return "bg-green-50 border-green-200";
        if (percent >= 50) return "bg-yellow-50 border-yellow-200";
        return "bg-red-50 border-red-200";
    };

    return (
        <div className="flex-1 bg-transparent sm:p-6">
            <div className="max-w-4xl w-full mx-auto space-y-2">

                <div className={`border-2 rounded-xl p-4 shadow-sm ${getScoreBg(scorePercentage)}`}>
                    <div className="text-center">
                        <h1 className="text-lg font-semibold text-gray-800 mb-2">Votre Résultat</h1>
                        <p className={`text-5xl font-bold ${getScoreColor(scorePercentage)}`}>
                            {scorePercentage}%
                        </p>
                    </div>
                    <div className="flex justify-center gap-6 mt-3 text-gray-700 text-sm">
                        <div className="text-center">
                            <p className="text-xl font-semibold">{score}</p>
                            <p className="text-green-600">✅ Correctes</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl font-semibold">{incorrectAnswers}</p>
                            <p className="text-red-600">❌ Incorrectes</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl font-semibold">{totalQuestions}</p>
                            <p className="text-gray-500">Total</p>
                        </div>
                    </div>
                </div>
                <div className="border border-slate-200 rounded-xl p-4 bg-white shadow">
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="text-lg font-bold text-slate-800">
                            Question {question.ordre}
                        </h2>
                        <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                                isCurrentQuestionCorrect
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                            }`}
                        >
                            {isCurrentQuestionCorrect ? "Correct" : "Incorrect"}
                        </span>
                    </div>

                    <h3 className="text-base font-semibold text-gray-900 mb-4">{question.texte}</h3>
                    <div className="mb-4">
                        <button
                            onClick={() => setShowUserResponses(prev => !prev)}
                            className="px-4 py-1 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                        >
                            {showUserResponses ? "Masquer mes réponses" : "Voir mes réponses"}
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {question.reponses.map((r) => {
                            const isSelected = userResponseIds.includes(r.id);
                            const isCorrect = r.isCorrect;
                            let style = "border-gray-300 bg-white";
                            
                            if (showUserResponses) {
                            if (isSelected && isCorrect) style = "border-green-500 bg-green-50 text-green-900";
                            else if (isSelected && !isCorrect) style = "border-red-500 bg-red-50 text-red-900";
                            else if (!isSelected && isCorrect) style = "border-green-400 bg-green-50 text-green-800";
                            } else {
                            if (isCorrect) style = "border-green-500 bg-green-50 text-green-900";
                            }

                            return (
                            <div
                                key={r.id}
                                className={`flex items-center justify-between p-3 border-2 rounded-lg ${style}`}
                            >
                                <span className="font-medium">{r.texte}</span>
                                {showUserResponses && isSelected && (
                                <span className="ml-2 text-sm text-blue-600 font-semibold">
                                    Your answer
                                </span>
                                )}
                            </div>
                            );
                        })}
                        </div>

                </div>
                <div className="flex justify-between">
                    <button
                        onClick={() => setOrder((prev) => Math.max(1, prev - 1))}
                        disabled={order === 1}
                        className="px-4 py-2 font-semibold text-gray-700 bg-white border rounded-lg shadow-sm hover:bg-gray-50 disabled:opacity-50"
                    >
                        ◀ Précédent
                    </button>
                    <button
                        onClick={() => setOrder((prev) => Math.min(totalQuestions, prev + 1))}
                        disabled={order === totalQuestions}
                        className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        Suivant ▶
                    </button>
                </div>
            </div>
        </div>
    );
}
