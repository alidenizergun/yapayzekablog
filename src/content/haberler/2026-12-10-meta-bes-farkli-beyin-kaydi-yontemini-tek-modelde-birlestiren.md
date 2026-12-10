---
title: "Meta, beş farklı beyin kaydı yöntemini tek modelde birleştiren Universal Brain Model'i tanıttı"
spot: "Meta'nın yapay zeka araştırma birimi FAIR, EEG, MEG, iEEG, fMRI ve fNIRS kayıtlarını birlikte öğrenen tek bir temel model geliştirdi. Model, 60 rakip modele karşı her kayıt yönteminde birinci oldu."
category: arastirma
tags: ["Meta", "BeyinAraştırması", "TemelModel"]
date: 2026-12-10T12:04:06+03:00
image: modeller
popularity: 38
brand: meta
imageQuery: "brain scan MRI laboratory"
photo:
  id: "pixabay-2815637"
  url: "/foto/px-2815637"
  alt: "mri, magnetic resonance imaging, diagnostics, hospital, test"
  author: "jarmoluk"
  authorUrl: "https://pixabay.com/users/jarmoluk-143740/"
  link: "https://pixabay.com/photos/mri-magnetic-resonance-imaging-2815637/"
  source: "pixabay"
photo2:
  id: "pixabay-2813908"
  url: "/foto/px-2813908"
  alt: "mri, magnetic resonance imaging, diagnostics, hospital, test"
  author: "jarmoluk"
  authorUrl: "https://pixabay.com/users/jarmoluk-143740/"
  link: "https://pixabay.com/photos/mri-magnetic-resonance-imaging-2813908/"
  source: "pixabay"
whyItMatters: "Beyin kayıtları cihaza göre ayrı ayrı çalışılıyordu; tek bir modelin hepsinde öne geçmesi, bu alanda ortak bir altyapı kurulabileceğini gösteriyor. Yine de klinik tanı için hazır olmadığı yazarlarca açıkça söyleniyor."
keyPoints:
  - "Meta FAIR, beş kayıt yöntemini birleştiren tek bir beyin modeli geliştirdi."
  - "Model, 60 rakip model arasında her kayıt yönteminde birinci oldu."
  - "Kod açık kaynak; ağırlıkların yalnızca küçük sürümleri paylaşıldı."
byNumbers:
  - value: "113.100 saat"
    label: "Eğitimde kullanılan beyin kaydı"
  - value: "308 milyon"
    label: "En büyük sürümün parametre sayısı"
  - value: "yüzde 71"
    label: "MEG ile cümle çözmede karakter doğruluğu"
  - value: "yüzde 75"
    label: "Nöbet tespitinde yakalanan nöbet oranı"
sources:
  - title: "Meta brings the foundation model approach behind modern AI to brain research"
    url: "https://the-decoder.com/meta-brings-the-foundation-model-approach-behind-modern-ai-to-brain-research/"
    publisher: "The Decoder"
---

Meta'nın yapay zeka araştırma birimi FAIR, beyin araştırmalarında kullanılan beş ayrı kayıt yöntemini tek çatı altında toplayan Universal Brain Model'i tanıttı. Model, büyük dil modellerinin arkasındaki temel model (foundation model) yaklaşımını beyin verisine uyguluyor. Çalışmayı Jean-Rémi King'in yönettiği Meta Brain & AI ekibi uluslararası ortaklarla yürüttü.

Model; EEG, MEG, iEEG, fMRI ve fNIRS kayıtlarını birlikte öğreniyor. Eğitimde yaklaşık 38.100 katılımcıdan, 526 çalışmadan toplanan ve herkese açık 113.100 saatlik beyin kaydı kullanıldı. Her yöntemin sinyali önce ortak bir biçime çevriliyor ve 3B koordinatlarla ortak bir anatomik referans uzayına yerleştiriliyor. Eğitimde verinin yüzde 75'i rastgele gizleniyor, model kalan yüzde 25'ten eksik kısmı tahmin etmeyi öğreniyor.

En büyük sürüm 308 milyon parametreli ve yaklaşık 590 GPU saatiyle, yani sekiz H100 üzerinde kabaca üç günde eğitildi. Sonuçlar, beş yöntemi kapsayacak biçimde genişletilen NeuralBench üzerinde ölçüldü: 74 görev ve 99 açık veri seti. Model, 60 rakip model arasında her kayıt yönteminde birinci oldu. MEG ile yazılan cümleleri çözmede yüzde 71 karakter doğruluğuna ulaştı; Brain2Qwerty'nin ilk sürümünde bu oran yüzde 63'tü. Saatte bir yanlış alarm sınırında, klinik EEG kayıtlarında hasta başına nöbetlerin yüzde 75'ini yakaladı; 2025 Nöbet Tespit Yarışması kazananı SeizureTransformer yüzde 60'ta kaldı.

## Sınırlar ve erişim

Model kişilik özelliklerini tahmin etmede ve fMRI ile DEHB, otizm ya da demans tespitinde başarısız oldu. Yazarlar, modelin tanı için uygun olmadığını belirtiyor. Kod ve NeuralBench, MIT lisansıyla açık kaynak. Ağırlıklar ise yalnızca 1,6 ile 85 milyon parametre arasındaki dört küçük sürüm için ticari olmayan lisansla Hugging Face'te yayımlandı; 308 milyonluk model henüz paylaşılmadı.
