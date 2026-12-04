---
title: "AWS, yapay zeka ajanlarına ve uygulamalara tek tek kimlik veren özelliği önizlemeye açtı"
spot: "Amazon Web Services, her yapay zeka ajanına ve iş yüküne benzersiz kimlik veren IAM özelliğini önizlemede sundu. Uzun ömürlü şifreler yerine kısa süreli kimlik bilgileri kullanılacak."
category: guvenlik
tags: ["AWS", "YapayZekaAjanları", "Kimlik"]
date: 2026-12-04T23:02:32+03:00
image: guvenlik
popularity: 35
brand: amazon
imageQuery: "server room cables security"
whyItMatters: "Ajanlar bulutta kendi başlarına işlem yaptıkça, hangi ajanın neye eriştiğini ayırt etmek ve paylaşılan gizli anahtarlardan kurtulmak güvenlik ekipleri için önem kazanıyor."
keyPoints:
  - "AWS, ajanlara ve iş yüklerine benzersiz kimlik veren IAM özelliğini önizlemeye açtı."
  - "Kimlik bilgileri kısa ömürlü; JWT'ler en fazla bir saat geçerli."
  - "Önizleme, AWS ticari bölgelerinde ek ücretsiz sunuluyor."
byNumbers:
  - value: "1 saate kadar"
    label: "JWT kimliklerinin geçerlilik süresi"
  - value: "12 saat"
    label: "X.509 kimliklerinin varsayılan süresi"
photo:
  id: "pixabay-8598424"
  url: "/foto/px-8598424"
  alt: "cloud, server, cloud computing, secure, digital"
  author: "kumar111aakashin"
  authorUrl: "https://pixabay.com/users/kumar111aakashin-15903972/"
  link: "https://pixabay.com/photos/cloud-server-cloud-computing-secure-8598424/"
  source: "pixabay"
photo2:
  id: "pixabay-3742114"
  url: "/foto/px-3742114"
  alt: "security, computer science, web, computer, virus"
  author: "axbenabdellah"
  authorUrl: "https://pixabay.com/users/axbenabdellah-10378450/"
  link: "https://pixabay.com/photos/security-computer-science-web-3742114/"
  source: "pixabay"
sources:
  - title: "AWS IAM Previews SPIFFE Identities for AI Agents and Workloads"
    url: "https://www.unite.ai/aws-iam-previews-spiffe-identities-for-ai-agents-and-workloads/"
    publisher: "Unite.AI"
---

Amazon Web Services (AWS), 4 Aralık'ta IAM ajan ve iş yükü kimliğini önizleme olarak duyurdu. Özellik, desteklenen her yapay zeka ajanına ve iş yüküne benzersiz bir kimlik veriyor. AWS Security Token Service (STS), kanıt niteliğindeki bilgileri doğruladıktan sonra kısa ömürlü kimlik bilgileri üretiyor; böylece uzun ömürlü bir gizli anahtar yerine iş yüküne bağlı kimlik kullanılabiliyor.

Önizleme, SPIFFE standardını kullanıyor ve kimlikleri JWT ile X.509 sertifikaları olarak veriyor. Kimlik yolları hesap, bölge, küme, ad alanı veya AgentCore çalışma ortamı adı gibi bilgilerle tanımlanabiliyor. Desteklenen iş yükleri Amazon EKS, Amazon Bedrock AgentCore Runtime ve AgentCore Gateway.

Kimlik bilgilerinin ömrü sınırlı: JWT'ler en fazla bir saat, X.509 sertifikaları varsayılan olarak 12 saat geçerli ve süre 1 ile 12 saat arasında ayarlanabiliyor. AWS SDK'ları bu bilgileri varsayılan zincirle aldığı için mevcut kodun değişmesi gerekmiyor. Erişim, kimliğe göre kaynak ve kurum politikalarıyla kısıtlanabiliyor; CloudTrail kayıtları işlemi hangi ajanın yaptığını gösteriyor.

AWS dışındaki hizmetler de kimlikleri AWS kimlik bilgisi olmadan doğrulayabiliyor. Özellik AWS ticari bölgelerinde ek ücret olmadan önizlemede sunuluyor.
