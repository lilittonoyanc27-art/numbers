import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Lightbulb, Target } from 'lucide-react';

const MIN = 1;
const MAX = 100;
const MAX_ATTEMPTS = 10;

const randomNumber = () => Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

export default function App() {
  const [secret, setSecret] = useState<number>(() => randomNumber());
  const [guess, setGuess] = useState('');
  const [history, setHistory] = useState<number[]>([]);
  const [status, setStatus] = useState<'playing' | 'win' | 'lose'>('playing');
  const [hint, setHint] = useState('Угадай число от 1 до 100');

  const attemptsLeft = MAX_ATTEMPTS - history.length;

  const lastDistance = useMemo(() => {
    if (history.length === 0) return null;
    return Math.abs(history[history.length - 1] - secret);
  }, [history, secret]);

  const resetGame = () => {
    setSecret(randomNumber());
    setGuess('');
    setHistory([]);
    setStatus('playing');
    setHint('Новая игра! Угадай число от 1 до 100');
  };

  const submitGuess = () => {
    if (status !== 'playing') return;

    const value = Number(guess);
    if (!Number.isInteger(value) || value < MIN || value > MAX) {
      setHint('Введи целое число от 1 до 100');
      return;
    }

    const nextHistory = [...history, value];
    setHistory(nextHistory);
    setGuess('');

    if (value === secret) {
      setStatus('win');
      setHint(`🎉 Верно! Это было число ${secret}.`);
      return;
    }

    if (nextHistory.length >= MAX_ATTEMPTS) {
      setStatus('lose');
      setHint(`Попытки закончились. Загаданное число: ${secret}.`);
      return;
    }

    if (value < secret) {
      setHint('Слишком маленькое число. Попробуй выше ⬆️');
    } else {
      setHint('Слишком большое число. Попробуй ниже ⬇️');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.25),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.2),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(16,185,129,0.2),transparent_40%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-2xl rounded-3xl border border-cyan-300/30 bg-slate-900/70 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.45)] p-8"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-black tracking-tight">3D Игра: Угадай число</h1>
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-300/40"
          >
            <RotateCcw className="w-4 h-4" />
            Заново
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            whileHover={{ rotateX: 6, rotateY: -6 }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            className="rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-6 text-slate-950 shadow-2xl"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-2 mb-2 font-semibold">
              <Target className="w-5 h-5" />
              Цель
            </div>
            <p className="text-sm font-medium">Угадать число от 1 до 100 за {MAX_ATTEMPTS} попыток.</p>
            <p className="mt-4 text-lg font-bold">Осталось попыток: {attemptsLeft}</p>
          </motion.div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <div className="flex items-center gap-2 text-cyan-300 font-semibold mb-3">
              <Lightbulb className="w-5 h-5" />
              Подсказка
            </div>
            <p className="text-base leading-relaxed">{hint}</p>
            {lastDistance !== null && status === 'playing' && (
              <p className="mt-2 text-sm text-white/70">Расстояние до числа: {lastDistance}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submitGuess()}
            placeholder="Введите число 1-100"
            className="flex-1 rounded-xl bg-black/30 border border-white/20 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <button
            onClick={submitGuess}
            disabled={status !== 'playing'}
            className="rounded-xl px-6 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 font-bold text-slate-950"
          >
            Проверить
          </button>
        </div>

        <div className="mt-6 rounded-2xl bg-black/25 border border-white/10 p-4">
          <p className="font-semibold mb-2">История попыток:</p>
          <div className="flex flex-wrap gap-2">
            {history.length === 0 ? (
              <span className="text-white/60">Пока пусто</span>
            ) : (
              history.map((item, i) => (
                <span key={`${item}-${i}`} className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm">
                  #{i + 1}: {item}
                </span>
              ))
            )}
          </div>
        </div>

        {status !== 'playing' && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-6 rounded-2xl p-5 border border-emerald-300/40 bg-emerald-500/20">
            <div className="flex items-center gap-2 text-xl font-bold">
              <Trophy className="w-6 h-6" />
              {status === 'win' ? 'Победа!' : 'Игра окончена'}
            </div>
            <p className="mt-2 text-white/90">Нажми «Заново», чтобы сыграть ещё.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
