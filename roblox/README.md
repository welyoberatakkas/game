# Roblox — Kırmızı Çubuk (Red Stick)

`RedStick.lua`, Roblox Studio'da Workspace'e kırmızı, dik duran bir çubuk ekler.

## Nasıl çalıştırılır

1. Roblox Studio'da yerini (place) aç.
2. Üst menüden **View → Command Bar**'ı aç.
3. `RedStick.lua` dosyasının **tamamını** kopyalayıp Command Bar'a yapıştır ve **Enter**'a bas.

Workspace'te `RedStick` adında 8 stud uzunluğunda, kırmızı bir silindir belirir ve seçili hale gelir.
Script tekrar çalıştırılabilir: eskisini silip yenisini koyar.

## Tek satırlık hızlı sürüm

Command Bar'a şunu da yapıştırabilirsin:

```lua
local p = Instance.new("Part") p.Name = "RedStick" p.Shape = Enum.PartType.Cylinder p.Size = Vector3.new(8, 0.5, 0.5) p.Color = Color3.fromRGB(196, 40, 28) p.Anchored = true p.CFrame = CFrame.new(0, 4, 0) * CFrame.Angles(0, 0, math.rad(90)) p.Parent = workspace
```

## Kalıcı hale getirmek

Çubuğun her oyun başlangıcında otomatik oluşmasını istersen, `RedStick.lua` içeriğini
**ServerScriptService** altında yeni bir `Script`'e yapıştırman yeterli (dosya adını
`RedStick.server.lua` olarak düşün). Command Bar'dan çalıştırıldığında ise parça
yer kaydına doğrudan eklenir ve place ile birlikte kaydedilir.

## Ayarlar

`RedStick.lua` başındaki iki değeri değiştirebilirsin:

- `STICK_LENGTH` — çubuğun uzunluğu (stud)
- `STICK_THICKNESS` — çubuğun kalınlığı (stud)
