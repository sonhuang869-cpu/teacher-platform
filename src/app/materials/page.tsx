'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import {
  SearchIcon,
  PlusIcon,
  FilterIcon,
  FileIcon,
  VideoIcon,
  BookIcon,
  DownloadIcon,
  TrashIcon,
  EditIcon,
} from '@/icons';
import { materials } from '@/data/mockData';

const getFileIcon = (type: string) => {
  switch (type) {
    case 'pdf':
      return <FileIcon className="text-red-500" size={24} />;
    case 'video':
      return <VideoIcon className="text-blue-500" size={24} />;
    case 'document':
      return <BookIcon className="text-green-500" size={24} />;
    default:
      return <FileIcon className="text-gray-500" size={24} />;
  }
};

export default function MaterialsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = ['all', ...new Set(materials.map((m) => m.subject))];

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject =
      selectedSubject === 'all' || material.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Materiais</h1>
            <p className="text-gray-500">Gerencie e compartilhe seus materiais didáticos</p>
          </div>
          <button className="btn-gradient text-sm">
            <PlusIcon size={18} className="mr-2" />
            Novo Material
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar materiais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedSubject === subject
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {subject === 'all' ? 'Todos' : subject}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card text-center">
            <p className="text-3xl font-bold text-primary-500">{materials.length}</p>
            <p className="text-sm text-gray-500">Total de Materiais</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-bold text-red-500">
              {materials.filter((m) => m.type === 'pdf').length}
            </p>
            <p className="text-sm text-gray-500">PDFs</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-bold text-blue-500">
              {materials.filter((m) => m.type === 'video').length}
            </p>
            <p className="text-sm text-gray-500">Vídeos</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-bold text-green-500">
              {materials.filter((m) => m.type === 'document').length}
            </p>
            <p className="text-sm text-gray-500">Documentos</p>
          </div>
        </div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              className="card group hover:border-primary-200 border border-transparent"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  {getFileIcon(material.type)}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-gray-100 rounded-lg" title="Editar">
                    <EditIcon size={16} className="text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg" title="Baixar">
                    <DownloadIcon size={16} className="text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg" title="Excluir">
                    <TrashIcon size={16} className="text-red-400" />
                  </button>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{material.title}</h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{material.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="px-2 py-1 bg-primary-50 text-primary-600 rounded">
                  {material.subject}
                </span>
                <span className="text-gray-400">{material.size}</span>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                Adicionado em{' '}
                {new Date(material.createdAt).toLocaleDateString('pt-BR')}
              </p>
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileIcon className="text-gray-400" size={32} />
            </div>
            <p className="text-gray-500 mb-4">Nenhum material encontrado</p>
            <button className="btn-gradient text-sm">
              <PlusIcon size={16} className="mr-2" />
              Adicionar Material
            </button>
          </div>
        )}

        {/* Upload Area */}
        <div className="card border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlusIcon className="text-primary-500" size={32} />
            </div>
            <p className="text-gray-600 mb-2">
              Arraste e solte arquivos aqui ou{' '}
              <button className="text-primary-500 font-medium">clique para selecionar</button>
            </p>
            <p className="text-sm text-gray-400">
              PDF, DOC, DOCX, MP4, AVI até 100MB
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
