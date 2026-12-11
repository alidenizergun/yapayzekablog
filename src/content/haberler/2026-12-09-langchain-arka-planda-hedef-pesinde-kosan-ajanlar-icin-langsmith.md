---
title: "LangChain, arka planda hedef peşinde koşan ajanlar için LangSmith Managed Agents'ı çıkardı"
spot: "LangChain, geliştiricilerin arka planda hedef doğrultusunda çalışan, önceki işleri hatırlayan ve Slack ile Gmail üzerinden birden fazla kullanıcıyla etkileşen ajanlar kurmasını sağlayan LangSmith Managed Agents'ı duyurdu."
category: ajanlar
tags: ["LangChain", "LangSmith", "YapayZekaAjanları"]
date: 2026-12-09T22:03:47+03:00
image: kod
popularity: 35
imageQuery: "server room cables"
whyItMatters: "Ajanları üretimde çalıştırmanın asıl zorluğu çalışma ortamı, hafıza ve denetim altyapısını kurmak; LangChain bu yükü yönetilen bir hizmete taşıyarak ajan geliştirmenin eşiğini düşürmeyi hedefliyor."
keyPoints:
  - "LangSmith Managed Agents, arka planda çalışan ve hafızası olan ajanlar için yönetilen bir hizmet."
  - "Hassas işlemler insan onayı için durdurulabiliyor, ajan kodu yalıtılmış ortamda çalışıyor."
  - "Hizmet beta olarak Plus ve Enterprise planlarında sunuluyor."
photo:
  id: "pixabay-3699316"
  url: "/foto/px-3699316"
  alt: "gears, skyline, work, mechanics, work processes"
  author: "geralt"
  authorUrl: "https://pixabay.com/users/geralt-9301/"
  link: "https://pixabay.com/photos/gears-skyline-work-mechanics-3699316/"
  source: "pixabay"
sources:
  - title: "LangChain Launches LangSmith Managed Agents for Persistent AI Agents"
    url: "https://www.unite.ai/langchain-launches-langsmith-managed-agents-for-persistent-ai-agents/"
    publisher: "Unite.AI"
---

LangChain, 9 Aralık 2026'da LangSmith Managed Agents'ı kullanıma sundu. Hizmetle ekipler, arka planda hedef peşinde koşan, önceki çalışmalardan edindiği bilgiyi saklayan ve Slack, Gmail gibi kanallar üzerinden birden fazla kullanıcıyla etkileşen ajanlar kurabiliyor.

Hizmet, açık kaynaklı Deep Agents altyapısı üzerine kurulu; bu altyapı plan yapıyor, araç çağırıyor ve alt ajanlara iş devrediyor. Müşteri iş mantığını sağlıyor, LangSmith ise çalışma ortamını, kalıcı durumu ve iz kayıtlarını yönetiyor.

## Geliştirme ve kalıcılık

LangSmith Studio'da kullanıcı ajanı düz yazıyla tarif ediyor; sistem talimatları, modeli, bağlantıları ve kanalları taslak olarak hazırlıyor. Ajanlar LangSmith, Slack ya da e-posta üzerinden denenebiliyor ve her çalışma izleniyor. Kodla tanımlanan ajanlar için `mda` komut satırı aracı kullanılıyor. Ajanlar çöküşten sonra ya da insan onayı için günlerce beklemenin ardından kaldığı yerden devam edebiliyor.

Hafıza, kullanıcıya özel ya da ajan genelinde ortak tutulabiliyor. İsteğe bağlı "dreaming" süreci son izleri gözden geçirip hafızayı güncelliyor.

## Denetim ve erişim

E-posta göndermek ya da kod birleştirmek gibi hassas işlemler insan onayı için duraklatılabiliyor. Araç politikaları çağrıları engelleyebiliyor, bir durdurma düğmesi çalışmaları iptal edebiliyor. Ajanın yazdığı kod yalıtılmış ortamlarda çalışıyor.

Hizmet OpenAI, Anthropic, Google ve diğer uyumlu sağlayıcıların modelleriyle çalışıyor. LangSmith Cloud, müşterinin kendi bulutunda (BYOC) ve kendi Kubernetes kümesinde sunuluyor. Dokümantasyonda "beta" olarak etiketlenen hizmet Plus ve Enterprise planlarında var; ücretlendirme kullanıma dayalı ve yeni aboneler yıl sonuna kadar Plus'a ücretsiz erişiyor.
