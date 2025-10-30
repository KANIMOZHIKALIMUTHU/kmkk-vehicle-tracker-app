# Vehicle Movement Map Simulation
Simulate a moving vehicle on an interactive map using React, React-Leaflet, and Tailwind CSS, featuring live coordinates, speed calculation, elapsed time, and play/pause controls.

## Project Features
1. Interactive map using OpenStreetMap + React-Leaflet.

2. Live vehicle movement based on static dummy route data.

3. Route path (polyline) shown in gray, travelled route in red.

4. Car marker 🚗 moves step-by-step along the route.

5. Control panel: Play/Pause/Reset, coordinates, timestamp, speed, and elapsed time.

6. Fully responsive UI with Tailwind CSS.

7. Easy to extend for multiple vehicles or new controls.

## Installation

git clone https://github.com/KANIMOZHIKALIMUTHU/kmkk-vehicle-tracker-app
cd vehicle-tracker-app
npm install

## Running Locally

npm start
Opens http://localhost:3000 in your browser.

## Project Structure

vehicle-tracker-app/
├── public/
│   └── dummy-route.json         # Route points and timestamps
├── src/
│   ├── VehicleMap.jsx           # Main map/simulation component
│   ├── App.jsx                  # App wrapper
│   └── index.js                 # React entry
├── index.css                    # Tailwind directives and global styles
└── package.json

## How It Works
1. Loads static route points from public/dummy-route.json.

2. Animates the car marker along each point.

3. Red polyline shows the travelled portion, gray the total path.

4. Calculates live speed and elapsed time using timestamps.

5. UI adapts to browser window size.

## Tech Stack
1. React

2. React-Leaflet & Leaflet

3. Tailwind CSS

4. OpenStreetMap

## Customization
1. Change route?
Edit public/dummy-route.json (first point is start, last is end).

2. Reverse direction?
Add .reverse() on route data array as needed.