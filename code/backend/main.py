from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="SolarPath API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SolarPanel(BaseModel):
    id: int
    name: str
    azimuth: float
    elevation: float
    efficiency: float
    output: float

class SunPosition(BaseModel):
    azimuth: float
    elevation: float
    timestamp: str

class OptimizationResult(BaseModel):
    panel_id: int
    optimal_azimuth: float
    optimal_elevation: float
    expected_efficiency: float
    energy_gain: float

@app.get("/")
async def root():
    return {"message": "SolarPath API - Dynamic Solar Panel Optimizer", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/panels", response_model=List[SolarPanel])
async def get_panels():
    panels = [
        {"id": 1, "name": "Panel A", "azimuth": 180, "elevation": 45, "efficiency": 85, "output": 4.2},
        {"id": 2, "name": "Panel B", "azimuth": 195, "elevation": 40, "efficiency": 82, "output": 3.9},
        {"id": 3, "name": "Panel C", "azimuth": 165, "elevation": 50, "efficiency": 88, "output": 4.5},
        {"id": 4, "name": "Panel D", "azimuth": 190, "elevation": 42, "efficiency": 80, "output": 3.7},
    ]
    return panels

@app.get("/api/sun-position", response_model=SunPosition)
async def get_sun_position():
    return SunPosition(
        azimuth=random.uniform(0, 360),
        elevation=random.uniform(0, 90),
        timestamp=datetime.now().isoformat()
    )

@app.post("/api/optimize", response_model=List[OptimizationResult])
async def optimize_panels(sun_position: SunPosition):
    panels = await get_panels()
    results = []
    
    for panel in panels:
        optimal_azimuth = sun_position.azimuth
        optimal_elevation = sun_position.elevation
        
        current_efficiency = panel["efficiency"]
        optimal_efficiency = 100 - abs(panel["azimuth"] - optimal_azimuth) * 0.3 - abs(panel["elevation"] - optimal_elevation) * 0.5
        optimal_efficiency = max(0, min(100, optimal_efficiency))
        
        energy_gain = (optimal_efficiency - current_efficiency) / 100 * 5
        
        results.append(OptimizationResult(
            panel_id=panel["id"],
            optimal_azimuth=optimal_azimuth,
            optimal_elevation=optimal_elevation,
            expected_efficiency=optimal_efficiency,
            energy_gain=energy_gain
        ))
    
    return results

@app.post("/api/panels/{panel_id}/adjust")
async def adjust_panel(panel_id: int, azimuth: float, elevation: float):
    return {
        "panel_id": panel_id,
        "new_azimuth": azimuth,
        "new_elevation": elevation,
        "status": "adjusted",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/energy-production")
async def get_energy_production():
    return {
        "current_output": random.uniform(15, 25),
        "daily_total": random.uniform(80, 120),
        "efficiency_gain": random.uniform(20, 30),
        "weather_factor": random.uniform(0.8, 1.0)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
