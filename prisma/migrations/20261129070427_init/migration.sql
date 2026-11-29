-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "githubId" TEXT NOT NULL,
    "login" TEXT NOT NULL,
    "name" TEXT,
    "avatar" TEXT,
    "accessToken" TEXT NOT NULL,
    "autoSync" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Folder" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Folder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FolderRepo" (
    "id" TEXT NOT NULL,
    "folderId" TEXT NOT NULL,
    "repoId" INTEGER NOT NULL,

    CONSTRAINT "FolderRepo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OSSRepo" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "repoId" INTEGER NOT NULL,

    CONSTRAINT "OSSRepo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReadmeProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "style" TEXT NOT NULL DEFAULT 'minimal',
    "autoSync" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReadmeProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReadmeSection" (
    "id" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "ReadmeSection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_githubId_key" ON "User"("githubId");

-- CreateIndex
CREATE UNIQUE INDEX "FolderRepo_folderId_repoId_key" ON "FolderRepo"("folderId", "repoId");

-- CreateIndex
CREATE UNIQUE INDEX "OSSRepo_userId_repoId_key" ON "OSSRepo"("userId", "repoId");

-- CreateIndex
CREATE UNIQUE INDEX "ReadmeProfile_userId_key" ON "ReadmeProfile"("userId");

-- AddForeignKey
ALTER TABLE "Folder" ADD CONSTRAINT "Folder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FolderRepo" ADD CONSTRAINT "FolderRepo_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OSSRepo" ADD CONSTRAINT "OSSRepo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReadmeProfile" ADD CONSTRAINT "ReadmeProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReadmeSection" ADD CONSTRAINT "ReadmeSection_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "ReadmeProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
