--!strict
-- Kırmızı çubuk / Red stick
--
-- Kullanım: Roblox Studio'da View > Command Bar'ı aç, bu dosyanın
-- tamamını yapıştır ve Enter'a bas. Workspace'e "RedStick" adında
-- kırmızı bir çubuk eklenir ve kamera ona odaklanır.
--
-- Usage: paste this whole file into the Studio Command Bar and hit Enter.

local Workspace = game:GetService("Workspace")

local STICK_LENGTH = 8 -- studs
local STICK_THICKNESS = 0.5 -- studs

-- Aynı isimde eski bir çubuk varsa temizle, böylece tekrar tekrar çalıştırılabilir.
local existing = Workspace:FindFirstChild("RedStick")
if existing then
	existing:Destroy()
end

local stick = Instance.new("Part")
stick.Name = "RedStick"
stick.Shape = Enum.PartType.Cylinder
-- Silindirin uzun ekseni X'tir; dik durması için 90 derece döndürüyoruz.
stick.Size = Vector3.new(STICK_LENGTH, STICK_THICKNESS, STICK_THICKNESS)
stick.Color = Color3.fromRGB(196, 40, 28) -- Really red
stick.Material = Enum.Material.SmoothPlastic
stick.Anchored = true
stick.CanCollide = true

-- Çubuğu spawn noktasının biraz önüne, zemine oturacak şekilde yerleştir.
local spawnCFrame = CFrame.new(0, 0, 0)
local spawnLocation = Workspace:FindFirstChildWhichIsA("SpawnLocation", true)
if spawnLocation then
	spawnCFrame = spawnLocation.CFrame
end

local basePosition = spawnCFrame.Position + spawnCFrame.LookVector * 6
stick.CFrame = CFrame.new(basePosition.X, basePosition.Y + STICK_LENGTH / 2, basePosition.Z)
	* CFrame.Angles(0, 0, math.rad(90))

stick.Parent = Workspace

-- Studio'da kamerayı yeni çubuğa odakla (oyun içinde çalıştırılırsa atlanır).
local ok, selection = pcall(function()
	return game:GetService("Selection")
end)
if ok and selection then
	selection:Set({ stick })
end

print("RedStick eklendi:", stick:GetFullName(), stick.Position)

return stick
