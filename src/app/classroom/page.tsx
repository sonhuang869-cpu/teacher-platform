'use client';

import { useState } from 'react';
import Image from 'next/image';
import DashboardLayout from '@/components/DashboardLayout';
import {
  VideoIcon,
  VideoOffIcon,
  MicIcon,
  MicOffIcon,
  ScreenShareIcon,
  MessageIcon,
  UsersIcon,
  PhoneIcon,
  SettingsIcon,
} from '@/icons';
import { lessons, students } from '@/data/mockData';

export default function ClassroomPage() {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [message, setMessage] = useState('');

  const currentLesson = lessons.find((l) => l.status === 'scheduled');
  const currentStudent = students.find((s) => s.id === currentLesson?.studentId);

  const messages = [
    { id: 1, sender: 'student', text: 'Olá professora!', time: '09:01' },
    { id: 2, sender: 'teacher', text: 'Olá João! Tudo bem?', time: '09:01' },
    { id: 3, sender: 'student', text: 'Tudo sim! Pronto para a aula de hoje.', time: '09:02' },
    { id: 4, sender: 'teacher', text: 'Ótimo! Vamos revisar equações do 2º grau.', time: '09:03' },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      // Would add message to chat
      setMessage('');
    }
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-120px)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Sala de Aula Virtual</h1>
            {currentLesson && (
              <p className="text-gray-500 text-sm">
                {currentLesson.subject} com {currentLesson.studentName}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-sm text-green-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Ao vivo
            </span>
            <span className="text-sm text-gray-500">
              Duração: 00:45:32
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex gap-4 min-h-0">
          {/* Video Area */}
          <div className={`flex-1 flex flex-col ${isChatOpen ? 'lg:w-2/3' : 'w-full'}`}>
            {/* Main Video */}
            <div className="flex-1 bg-gray-900 rounded-2xl overflow-hidden relative">
              {isVideoOn ? (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&h=800&fit=crop)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center">
                    <span className="text-4xl text-white font-semibold">MS</span>
                  </div>
                </div>
              )}

              {/* Student PiP */}
              <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
                {currentStudent?.avatar ? (
                  <Image
                    src={currentStudent.avatar}
                    alt={currentStudent.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-xl text-white font-semibold">
                      {currentLesson?.studentName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-1 rounded">
                  {currentLesson?.studentName.split(' ')[0]}
                </div>
              </div>

              {/* Whiteboard Overlay (when screen sharing) */}
              {isScreenSharing && (
                <div className="absolute inset-0 bg-white flex items-center justify-center">
                  <div className="text-center">
                    <ScreenShareIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Compartilhando sua tela</p>
                    <button
                      onClick={() => setIsScreenSharing(false)}
                      className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg text-sm"
                    >
                      Parar compartilhamento
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 py-4">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-4 rounded-full transition-colors ${
                  isMicOn ? 'bg-gray-200 hover:bg-gray-300' : 'bg-red-500 text-white'
                }`}
              >
                {isMicOn ? <MicIcon size={24} /> : <MicOffIcon size={24} />}
              </button>
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-4 rounded-full transition-colors ${
                  isVideoOn ? 'bg-gray-200 hover:bg-gray-300' : 'bg-red-500 text-white'
                }`}
              >
                {isVideoOn ? <VideoIcon size={24} /> : <VideoOffIcon size={24} />}
              </button>
              <button
                onClick={() => setIsScreenSharing(!isScreenSharing)}
                className={`p-4 rounded-full transition-colors ${
                  isScreenSharing ? 'bg-primary-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                <ScreenShareIcon size={24} />
              </button>
              <button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`p-4 rounded-full transition-colors ${
                  isChatOpen ? 'bg-primary-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                <MessageIcon size={24} />
              </button>
              <button className="p-4 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                <SettingsIcon size={24} />
              </button>
              <button className="p-4 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors">
                <PhoneIcon size={24} />
              </button>
            </div>
          </div>

          {/* Chat Panel */}
          {isChatOpen && (
            <div className="w-full lg:w-80 card flex flex-col">
              {/* Chat Header */}
              <div className="flex items-center justify-between pb-4 border-b">
                <h3 className="font-semibold">Chat</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <UsersIcon size={16} />
                  <span>2 participantes</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'teacher' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                        msg.sender === 'teacher'
                          ? 'bg-primary-500 text-white rounded-br-md'
                          : 'bg-gray-100 text-gray-900 rounded-bl-md'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === 'teacher' ? 'text-white/70' : 'text-gray-400'
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="pt-4 border-t">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Digite uma mensagem..."
                    className="flex-1 input-field text-sm"
                  />
                  <button type="submit" className="btn-gradient px-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
