import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './app'
import './style.css'

const rootEl = document.getElementById('app')!
const root = createRoot(rootEl)

root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
)
