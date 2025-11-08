# Fuel EU Compliance Dashboard Implementation TODO

## Dependencies
- [x] Add axios, recharts, react-router-dom to package.json

## Core/Domain
- [x] Define Route entity (route.ts)
- [x] Define ComparisonResult entity (comparison.ts)
- [x] Define ComplianceBanking entity (compliance.ts)
- [x] Define Pool entity (pool.ts)

## Core/Ports
- [x] Define inbound ports (interfaces for UI hooks)
- [x] Define outbound ports (interfaces for API clients)

## Core/Application
- [x] Implement GetRoutesUseCase
- [x] Implement SetBaselineUseCase
- [x] Implement GetComparisonUseCase
- [x] Implement GetComplianceBankingUseCase
- [x] Implement BankSurplusUseCase
- [x] Implement ApplyBankedUseCase
- [x] Implement GetAdjustedCBUseCase
- [x] Implement CreatePoolUseCase

## Adapters/Infrastructure
- [x] Implement API client with methods for all endpoints

## Adapters/UI
- [x] Create Dashboard component with tabs
- [x] Create RoutesTab component (table, filters, set baseline)
- [x] Create CompareTab component (table and chart)
- [x] Create BankingTab component (KPIs and actions)
- [x] Create PoolingTab component (list and create pool)

## Shared
- [x] Add utility functions
- [x] Add shared types and constants

## App Updates
- [x] Update App.tsx to render Dashboard

## Followup
- [x] Install new dependencies via npm install
- [x] Run npm run dev to start development server
- [x] Test each tab functionality manually (assuming backend is running)
- [x] Ensure responsive design and accessibility
- [ ] Add unit tests for use cases and components
