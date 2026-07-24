import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for AI Weekly Progress Coach Report
  app.post('/api/ai-insight', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          insight: 'Excelente progresso semanal! Mantenha a cadência, focado na progressão de carga e descanso adequado entre os treinos de superiores e inferiores.'
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const { summary, gymName, checkIns, sessions } = req.body;

      const prompt = `Você é um treinador de musculação especialista, motivador e focado em hipertrofia e saúde em uma academia.
Análise de Desempenho Semanal:
- Nome da Academia: ${gymName || 'Academia'}
- Período: ${summary?.startDate} a ${summary?.endDate}
- Check-ins realizados: ${summary?.totalCheckIns} de ${summary?.targetCheckIns}
- Volume total levantado: ${summary?.totalVolumeKg} kg (${summary?.volumeChangePercentage}% vs semana anterior)
- Treinos de Superiores: ${summary?.upperSessionsCount} | Treinos de Inferiores: ${summary?.lowerSessionsCount}
- Tempo em treino: ${summary?.totalWorkoutMinutes} minutos
- Metas atingidas: ${summary?.goalsAchievedCount} de ${summary?.totalGoalsCount}

Forneça um feedback personalizado e motivador em 3 parágrafos curtos em português:
1) Análise do volume e consistência nos check-ins.
2) Equilíbrio entre treinos de superiores e inferiores (destaque a importância do Leg Day e recuperação).
3) Uma dica prática para a próxima semana para bater novas metas.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const insightText = response.text || 'Continue firme nos treinos! O equilíbrio entre superiores e inferiores é a chave do sucesso.';
      return res.json({ insight: insightText });
    } catch (error) {
      console.error('Error generating AI insight:', error);
      return res.status(200).json({
        insight: 'Sua consistência nesta semana é inspiradora. Continue registrando seus check-ins e acompanhando a evolução de cargas!'
      });
    }
  });

  // Vite middleware for dev or static server for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
