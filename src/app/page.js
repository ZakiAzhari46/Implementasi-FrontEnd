'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [mahasiswa, setMahasiswa] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMahasiswa()
  }, [])

  async function getMahasiswa() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('mahasiswa')
        .select('*')

      if (error) {
        console.log(error)
      } else {
        setMahasiswa(data || [])
      }
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-start items-center p-6 md:p-12 overflow-hidden selection:bg-indigo-500 selection:text-white">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="w-full max-w-5xl z-10 space-y-8">
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800/80 pb-6 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Portal Akademik
            </h1>
            <p className="text-sm md:text-base text-slate-400 mt-2 font-medium">
              Data Mahasiswa Terdaftar & Program Studi
            </p>
          </div>
          
          <button 
            onClick={getMahasiswa}
            className="self-start px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-medium rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 flex items-center gap-2 text-sm border border-indigo-500/30"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" />
            </svg>
            Refresh Data
          </button>
        </div>

        {/* Main Content Area */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/60 rounded-2xl overflow-hidden shadow-2xl">
          {loading ? (
            /* Loading State */
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
              </div>
              <p className="text-slate-400 text-sm animate-pulse">Menghubungkan ke database Supabase...</p>
            </div>
          ) : mahasiswa.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center space-y-4">
              <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center border border-slate-700/50">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-300">Belum ada data mahasiswa</h3>
                <p className="text-slate-500 text-sm mt-1 max-w-sm">
                  Pastikan table <code className="text-indigo-400 px-1 bg-slate-950 rounded text-xs">mahasiswa</code> sudah dibuat di database Supabase Anda dan memiliki record data.
                </p>
              </div>
            </div>
          ) : (
            /* Table view */
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/80 border-b border-slate-800">
                    <th className="py-4 px-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">NIM</th>
                    <th className="py-4 px-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">Nama Lengkap</th>
                    <th className="py-4 px-6 text-xs font-semibold tracking-wider text-slate-400 uppercase">Program Studi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {mahasiswa.map((mhs, idx) => (
                    <tr key={mhs.id || idx} className="hover:bg-slate-800/20 transition-colors duration-150 group">
                      <td className="py-4 px-6 text-sm font-mono text-indigo-400 font-medium">{mhs.nim}</td>
                      <td className="py-4 px-6 text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{mhs.nama}</td>
                      <td className="py-4 px-6 text-sm">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {mhs.prodi}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 pt-4">
          <p>© {new Date().getFullYear()} Universitas Cloud Computing. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Supabase Connected</span>
          </div>
        </div>
      </div>
    </div>
  )
}
