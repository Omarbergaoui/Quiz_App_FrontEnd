import { useNavigate } from "react-router-dom";
import useAuthRedirect from "../Hooks/useAuthRedirect";
import { useAuthStore } from "../Store/Authstore";
import FullPageLoader from "./FullPageLoader";
import "../App.css"
import axios from "axios";
import { toast } from "react-toastify";
import React, { useState } from "react";
import { eventBus } from "../Hooks/eventBus";
import { Upload, FileText, Plus } from "lucide-react";

export default function Dashboard() {
  const [pdfFile, setPdfFile] = useState(null);
  const navigate=useNavigate()
  const [paragraphText, setParagraphText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleFileUpload = (e) => { if (e.target.files.length > 0) { setPdfFile(e.target.files[0]); } };
  const handleGenerate = async () => {
  if (!paragraphText && !pdfFile) return;
  setIsLoading(true);
  try {
    let response;
    if (paragraphText) {
      response = await axios.post(
        "http://localhost:8080/quiz-attempts/generate",
        { texte: paragraphText },
        { withCredentials: true }
      );
    } else if (pdfFile) {
      const formData = new FormData();
      formData.append("file", pdfFile);
      response = await axios.post(
        "http://localhost:8080/quiz-attempts/generate/pdf",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
    }
    const quizId = response?.data?.id;
    if (!quizId) {
      toast.error("Aucun ID de quiz renvoyé par le backend");
      return;
    }

    eventBus.emit("quizAdded", response.data);
    navigate(`/quiz/${quizId}`);
  } catch (error) {
    toast.error("Erreur lors de la création du quiz !");
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};


  return (
    <main className="container mx-auto px-4 py-8">
      {isLoading && ( 
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-50"> 
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <p className="text-lg font-semibold">Génération du quiz en cours...</p> 
          </div> 
        </div> )}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Create your quizzes effortlessly!
          </h2>
          <p className="text-lg text-gray-600">
            Upload your materials and let us do the rest.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="shadow-lg border-0 bg-white/95 backdrop-blur-sm rounded-xl hover:shadow-xl transition-shadow">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-violet-100 rounded-lg">
                  <FileText className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Upload PDF Document
                </h3>
              </div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-violet-400 transition-colors">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={!!paragraphText}
                  id="pdf-upload"
                />
                <label htmlFor="pdf-upload" className="cursor-pointer block">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 font-medium">
                    {pdfFile ? pdfFile.name : "Drop your PDF here or click to browse"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Supports PDF files up to 10MB
                  </p>
                </label>
              </div>
            </div>
          </div>
          <div className="shadow-lg border-0 bg-white/95 backdrop-blur-sm rounded-xl hover:shadow-xl transition-shadow">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Plus className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Add Text Content
                </h3>
              </div>
              <textarea
                placeholder="Paste your paragraph or text content here. You can include study materials, notes, or any educational content you'd like to turn into a quiz..."
                value={paragraphText}
                disabled={!!pdfFile}
                onChange={(e) => setParagraphText(e.target.value)}
                className="w-full min-h-[200px] resize-none rounded-lg outline-none border border-gray-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200 p-3 text-gray-700 placeholder-gray-400"
              />
              <p className="text-sm text-gray-500 mt-2">
                {paragraphText.length}/2000 characters
              </p>
            </div>
          </div>
        </div>
        <div className="text-center mt-8">
          <button
            onClick={handleGenerate}
            disabled={!pdfFile && !paragraphText}
            className="px-12 py-4 bg-gradient-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Quiz
          </button>
        </div>
      </div>
    </main>
  );
}

