import { render } from 'preact-render-to-string';
import { Hello } from './Hello.js';

console.log(render(<Hello firstName="John" lastName="Doe" />));
