/**
 * @fileoverview WSE WRLD — Svelte 5 app entry point.
 * Mounts the root App component into the #app container.
 * "No clout. No hierarchy. Only Art."
 *
 * @module main
 */

import { mount } from 'svelte';
import App from './App.svelte';

const app = mount(App, { target: document.getElementById('app') });
