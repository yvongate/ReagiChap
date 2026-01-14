-- Migration pour ajouter la fonctionnalité de sauvegarde de posts LinkedIn

-- Créer la table des thèmes de posts sauvegardés
CREATE TABLE "saved_post_themes" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saved_post_themes_pkey" PRIMARY KEY ("id")
);

-- Créer la table des posts sauvegardés
CREATE TABLE "saved_posts" (
    "id" TEXT NOT NULL,
    "themeId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "postUrl" TEXT NOT NULL,
    "postTitle" TEXT,
    "postAuthor" TEXT NOT NULL,
    "postAuthorImage" TEXT,
    "postContent" TEXT NOT NULL,
    "postImages" TEXT[],
    "savedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "saved_posts_pkey" PRIMARY KEY ("id")
);

-- Créer les index
CREATE INDEX "saved_post_themes_userId_idx" ON "saved_post_themes"("userId");
CREATE INDEX "saved_posts_userId_idx" ON "saved_posts"("userId");
CREATE INDEX "saved_posts_themeId_idx" ON "saved_posts"("themeId");
CREATE INDEX "saved_posts_postUrl_idx" ON "saved_posts"("postUrl");

-- Ajouter les contraintes de clés étrangères
ALTER TABLE "saved_post_themes" ADD CONSTRAINT "saved_post_themes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "saved_posts" ADD CONSTRAINT "saved_posts_themeId_fkey" FOREIGN KEY ("themeId") REFERENCES "saved_post_themes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "saved_posts" ADD CONSTRAINT "saved_posts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
