-- Migration: Add EventPackageConfig singleton table for event package calculator pricing & items
CREATE TABLE IF NOT EXISTS "EventPackageConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "configJson" TEXT NOT NULL DEFAULT '{}',
    "updatedAt" DATETIME NOT NULL
);
