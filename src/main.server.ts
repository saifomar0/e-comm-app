import { bootstrapApplication,BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (x:BootstrapContext) => bootstrapApplication(App, config,x);

export default bootstrap;
