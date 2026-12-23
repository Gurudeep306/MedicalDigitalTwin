# Medical Digital Twin Platform

**Live demo:** https://gurudeep306.github.io/MedicalDigitalTwin/ · **Video:** [DEMO.mp4](DEMO.mp4)

> Student project for learning. It is not medical advice. The demo sign-in accepts any name and stays in your browser.

A medical visualization platform combining personalized human anatomy, medicine simulations, and interactive 3D rendering.

## Project Structure

```
project/
├── frontend/          # Next.js React TypeScript web application
│   ├── src/
│   │   ├── app/         # Pages and styles
│   │   ├── components/  # OpenAnatomyStage: the 3D body
│   │   └── types/       # TypeScript types
│   ├── public/models/   # 3D organ models
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.js
│
├── backend/          # FastAPI Python backend
│   ├── app/
│   │   ├── api/      # API route handlers
│   │   ├── core/     # Configuration and settings
│   │   ├── models/   # SQLAlchemy database models
│   │   ├── schemas/  # Pydantic request/response schemas
│   │   ├── db/       # Database utilities
│   │   └── main.py   # FastAPI application entry point
│   └── requirements.txt
│
└── docs/            # Documentation
```

## MVP Features (Phase 1)

- ✅ 3D Anatomy Viewer
- ✅ Medicine Search
- ✅ Organ Highlighting
- ✅ Side-effect Animations

## Tech Stack

### Frontend
- **Framework**: Next.js 15 + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js + React Three Fiber
- **State Management**: React hooks

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Data**: sample data in memory (the website does not call this API yet)

## Quick Start

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Backend Setup

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python -m app.main
```

Backend runs at [http://localhost:8000](http://localhost:8000)

## API Endpoints

### Medicines
- `GET /api/medicines/search?q=query` - Search medicines
- `GET /api/medicines/{id}` - Get medicine details
- `GET /api/medicines/{id}/side-effects` - Get side effects

### Patients
- `POST /api/patients` - Create patient
- `GET /api/patients/{id}` - Get patient details
- `PUT /api/patients/{id}/medications` - Update medications

### Simulation
- `POST /api/simulation/medicine-effects` - Simulate medicine effects
- `POST /api/simulation/organ-damage` - Simulate organ damage

## Development Roadmap

### Phase 1 - MVP (Current)
- 3D anatomy viewer
- Medicine search
- Organ highlighting
- Side-effect animations

### Phase 2 - Personalization
- Personalized body generation
- Disease-aware visualization
- Medical record integration

### Phase 3 - Advanced Simulation
- Long-term toxicity simulation
- Organ degeneration engine
- Timeline progression

### Phase 4 - Digital Twin
- Full physiological simulations
- Predictive AI systems
- Real-time body state modeling

### Phase 5 - Enterprise Scale
- Hospital integrations
- VR/XR support
- Clinical research systems

## Next Steps

1. Install frontend and backend dependencies
2. Set up PostgreSQL database
3. Implement Three.js 3D anatomy viewer
4. Connect to medical databases (DrugBank, OpenFDA)
5. Build medicine interaction simulation engine

## Credits

3D anatomy models: BodyParts3D, © The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan.

## License

Proprietary - Medical Digital Twin Platform
