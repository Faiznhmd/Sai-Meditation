import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',fullyParallel:false,use:{baseURL:'http://localhost:3000',channel:'msedge',headless:true},webServer:{command:'npm run start -w @sai/web',url:'http://localhost:3000',reuseExistingServer:!process.env.CI,timeout:120000},reporter:'list'});
