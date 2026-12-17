import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Provider from "@/provide.tsx";

import '@fontsource-variable/figtree';

const darwin = /Macintosh|Mac OS X/.test(
	navigator.userAgent
);

document.documentElement.classList.toggle('darwin', darwin);

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<Provider>
			<App />
		</Provider>
	</StrictMode>,
)
