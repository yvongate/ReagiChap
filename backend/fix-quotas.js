// Script pour corriger les quotas dans la base de données
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixQuotas() {
  console.log('🔧 Début de la correction des quotas...\n');

  try {
    // 1. Vérifier l'état actuel
    console.log('📊 État actuel de la base de données:');
    const users = await prisma.user.findMany({
      include: { usage: true },
    });

    console.log(`Total utilisateurs: ${users.length}\n`);

    for (const user of users) {
      if (user.usage) {
        console.log(`User: ${user.email}`);
        console.log(`  Plan: ${user.plan}`);
        console.log(`  Daily quota actuel: ${user.usage.dailyCommentsQuota}`);
        console.log(`  Monthly quota actuel: ${user.usage.monthlyCommentsQuota}\n`);
      }
    }

    // 2. Corriger les quotas pour les utilisateurs BETA
    console.log('🔄 Correction des quotas BETA (10/jour, 300/mois)...');
    const betaUsers = await prisma.user.findMany({
      where: { plan: 'beta' },
      include: { usage: true },
    });

    for (const user of betaUsers) {
      if (user.usage) {
        await prisma.usage.update({
          where: { userId: user.id },
          data: {
            dailyCommentsQuota: 10,
            dailyRegenerationsQuota: 10,
            monthlyCommentsQuota: 300,
            monthlyRegenerationsQuota: 300,
          },
        });
        console.log(`✅ ${user.email} (beta) -> 10/jour, 300/mois`);
      }
    }

    // 3. Corriger les quotas pour les utilisateurs INFLUENCER
    console.log('\n🔄 Correction des quotas INFLUENCER (32/jour, 1000/mois)...');
    const influencerUsers = await prisma.user.findMany({
      where: { plan: 'influencer' },
      include: { usage: true },
    });

    for (const user of influencerUsers) {
      if (user.usage) {
        await prisma.usage.update({
          where: { userId: user.id },
          data: {
            dailyCommentsQuota: 32,
            dailyRegenerationsQuota: 32,
            monthlyCommentsQuota: 1000,
            monthlyRegenerationsQuota: 1000,
          },
        });
        console.log(`✅ ${user.email} (influencer) -> 32/jour, 1000/mois`);
      }
    }

    // 4. Corriger les quotas pour les utilisateurs PRO
    console.log('\n🔄 Correction des quotas PRO (32/jour, 1000/mois)...');
    const proUsers = await prisma.user.findMany({
      where: { plan: 'pro' },
      include: { usage: true },
    });

    for (const user of proUsers) {
      if (user.usage) {
        await prisma.usage.update({
          where: { userId: user.id },
          data: {
            dailyCommentsQuota: 32,
            dailyRegenerationsQuota: 32,
            monthlyCommentsQuota: 1000,
            monthlyRegenerationsQuota: 1000,
          },
        });
        console.log(`✅ ${user.email} (pro) -> 32/jour, 1000/mois`);
      }
    }

    // 5. Vérification finale
    console.log('\n📊 Vérification finale:');
    const finalUsers = await prisma.user.findMany({
      include: { usage: true },
    });

    for (const user of finalUsers) {
      if (user.usage) {
        console.log(`${user.email} (${user.plan}):`);
        console.log(`  Daily: ${user.usage.dailyCommentsQuota} commentaires/jour`);
        console.log(`  Monthly: ${user.usage.monthlyCommentsQuota} commentaires/mois`);
      }
    }

    console.log('\n✅ Correction terminée avec succès !');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixQuotas();
