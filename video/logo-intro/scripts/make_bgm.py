"""
달빛 베이커리 홍보영상용 배경음악을 코드로 직접 만들어 WAV로 저장합니다(저작권 걱정 없는 자체 제작 곡).

  python3 scripts/make_bgm.py            → public/promo/bgm.wav

- 템포 80 BPM, 4/4박 → 한 마디 = 정확히 3초.
  영상 장면이 3초·9초·15초에서 바뀌므로 마디 경계와 맞아떨어집니다.
- 0~3초   : 부드러운 패드 + 브랜드 이름 등장 순간 반짝이는 종소리
- 3~9초   : 식빵 장면 — 일렉트릭 피아노 + 베이스, 잔잔하게(6초부터 셰이커)
- 9~15초  : 크루아상 장면 — 킥·림·셰이커가 들어오고 마림바 멜로디
- 15~20초 : 마무리 — 브랜드 이름 등장(15.9초)에 맞춰 반짝임, 18초에 마지막 화음으로 끝

필요: numpy, scipy
"""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
BPM = 80
BEAT = 60 / BPM          # 0.75초
BAR = BEAT * 4           # 3초
LENGTH = 20.0            # 영상 길이(초)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'promo', 'bgm.wav')

rng = np.random.default_rng(7)
N = int(SR * (LENGTH + 3))  # 잔향 여유
L = np.zeros(N)
R = np.zeros(N)
REV_L = np.zeros(N)  # 잔향으로 보낼 신호
REV_R = np.zeros(N)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def place(sig, t, gain=1.0, pan=0.0, rev=0.25):
    """sig를 t초 위치에 더함. pan: -1(왼쪽)~1(오른쪽), rev: 잔향 보내는 양"""
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    gl, gr = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    L[i:i + len(sig)] += sig * gl
    R[i:i + len(sig)] += sig * gr
    REV_L[i:i + len(sig)] += sig * gl * rev
    REV_R[i:i + len(sig)] += sig * gr * rev


def lowpass(x, cutoff, order=2):
    return sosfilt(butter(order, cutoff, 'low', fs=SR, output='sos'), x)


def highpass(x, cutoff, order=2):
    return sosfilt(butter(order, cutoff, 'high', fs=SR, output='sos'), x)


# ── 악기 ────────────────────────────────────────────────

def e_piano(m, dur):
    """FM 방식 일렉트릭 피아노(로즈 느낌)"""
    n = int(SR * (dur + 1.6))
    t = np.arange(n) / SR
    f = hz(m)
    index = 1.4 * np.exp(-t / 0.35)
    mod = np.sin(2 * np.pi * f * t) * index
    tone = np.sin(2 * np.pi * f * t + mod) + 0.12 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.4)
    env = np.minimum(t / 0.006, 1) * np.exp(-t / 1.4)
    rel = np.clip(1 - (t - dur) / 0.5, 0, 1)  # 손 떼면 0.5초 동안 사라짐
    trem = 1 + 0.08 * np.sin(2 * np.pi * 4.5 * t)
    return tone * env * rel * trem


def pad(midis, dur):
    """디튠된 톱니파 여러 개 + 저역 통과 필터 → 포근한 패드"""
    n = int(SR * (dur + 0.8))
    t = np.arange(n) / SR
    x = np.zeros(n)
    for m in midis:
        for det in (-0.07, 0.0, 0.07):
            f = hz(m + det)
            ph = rng.random()
            x += 2 * ((f * t + ph) % 1) - 1
    x = lowpass(x / (len(midis) * 3), 900, 2)
    env = np.minimum(t / 0.6, 1) * np.clip(1 - (t - dur) / 0.8, 0, 1)
    return x * env


def bass(m, dur):
    n = int(SR * (dur + 0.3))
    t = np.arange(n) / SR
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    env = np.minimum(t / 0.008, 1) * np.exp(-t / 0.9) * np.clip(1 - (t - dur) / 0.12, 0, 1)
    return lowpass(x * env, 600, 2)


def bell(m, decay=1.2):
    """종/글로켄슈필(비정수배 배음)"""
    n = int(SR * (decay * 3))
    t = np.arange(n) / SR
    f = hz(m)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t / decay)
         + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / (decay * 0.35))
         + 0.15 * np.sin(2 * np.pi * f * 5.40 * t) * np.exp(-t / (decay * 0.15)))
    return x * np.minimum(t / 0.002, 1)


def marimba(m, dur):
    n = int(SR * 1.4)
    t = np.arange(n) / SR
    f = hz(m)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.55)
         + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / 0.08)
         + 0.1 * np.sin(2 * np.pi * f * 10 * t) * np.exp(-t / 0.02))
    return x * np.minimum(t / 0.002, 1)


def kick():
    n = int(SR * 0.4)
    t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t / 0.04)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.13)


def shaker(accent=1.0):
    n = int(SR * 0.09)
    t = np.arange(n) / SR
    x = highpass(rng.standard_normal(n), 6000, 2)
    env = np.minimum(t / 0.015, 1) * np.exp(-t / 0.025)
    return x * env * accent


def rim():
    n = int(SR * 0.12)
    t = np.arange(n) / SR
    x = 0.6 * np.sin(2 * np.pi * 1700 * t) * np.exp(-t / 0.012)
    x += highpass(rng.standard_normal(n), 2500) * np.exp(-t / 0.02) * 0.5
    return x


# ── 곡 ─────────────────────────────────────────────────
# (마디 번호, 마디 안 박자 위치, 길이(박), 화음 음들, 베이스 음)
F_MAJ7 = [53, 57, 60, 64]
D_M7 = [53, 57, 60, 62]
BB_MAJ7 = [53, 57, 58, 62]
C_MAJ = [52, 55, 60, 64]
A_M7 = [55, 57, 60, 64]
GM7_C = [53, 55, 58, 62]
F_MAJ9 = [57, 60, 64, 67]

CHORDS = [
    (0, 0, 4, F_MAJ7, 41),
    (1, 0, 2, F_MAJ7, 41), (1, 2, 2, D_M7, 38),
    (2, 0, 2, BB_MAJ7, 34), (2, 2, 2, C_MAJ, 36),
    (3, 0, 2, F_MAJ7, 41), (3, 2, 2, A_M7, 33),
    (4, 0, 2, BB_MAJ7, 34), (4, 2, 2, C_MAJ, 36),
    (5, 0, 2, D_M7, 38), (5, 2, 2, GM7_C, 36),
    (6, 0, 2.67, F_MAJ9, 41),
]


def at(bar, beat):
    return bar * BAR + beat * BEAT


for bar, beat, beats, notes, root in CHORDS:
    t0, dur = at(bar, beat), beats * BEAT
    # 패드: 처음부터 끝까지 깔림
    place(pad(notes, dur), t0, gain=0.10, rev=0.4)
    if bar == 0:  # 인트로는 패드 + 종소리만
        continue
    # 일렉트릭 피아노: 마디 첫 박 화음 + 반 박 뒤 살짝 밀어 치는 화음
    for k, m in enumerate(notes):
        strum = k * 0.012
        place(e_piano(m, dur * 0.9), t0 + strum, gain=0.16, pan=-0.25 + k * 0.15, rev=0.3)
        if bar in (3, 4, 5):  # 크루아상 장면부터 리듬을 조금 더
            place(e_piano(m, BEAT * 0.4), t0 + 1.5 * BEAT + strum, gain=0.09, pan=-0.25 + k * 0.15, rev=0.3)
    # 베이스
    if bar >= 1:
        place(bass(root, dur * 0.95), t0, gain=0.45, rev=0.05)
        if bar in (3, 4, 5):
            place(bass(root + 12, BEAT * 0.4), t0 + 1.5 * BEAT, gain=0.22, rev=0.05)

# 브랜드 이름 등장(0~1초)에 맞춘 반짝임
for k, m in enumerate([72, 77, 81, 84, 89]):
    place(bell(m, 1.0), 0.15 + k * 0.11, gain=0.10, pan=-0.4 + k * 0.2, rev=0.5)

# 식빵 장면 끝(8.25초)에 짧은 연결음
for k, m in enumerate([79, 81, 84]):
    place(bell(m, 0.6), at(2, 3) + k * BEAT / 3, gain=0.07, pan=0.3, rev=0.5)

# 마림바 멜로디(크루아상 장면부터)
MELODY = [
    (3, 0, 81), (3, 1, 79), (3, 1.5, 77), (3, 2, 76), (3, 3, 72),
    (4, 0, 74), (4, 1, 77), (4, 1.5, 81), (4, 2, 79), (4, 3.5, 77),
    (5, 0, 77), (5, 2, 74), (5, 3, 79),
]
for bar, beat, m in MELODY:
    place(marimba(m, 0.5), at(bar, beat), gain=0.22, pan=0.15, rev=0.35)

# 타악기: 6초부터 셰이커, 9~18초 킥·림
for bar in range(2, 6):
    for e in range(8):
        swing = 0.04 if e % 2 else 0.0
        place(shaker(1.0 if e % 2 else 0.6), at(bar, e / 2 + swing), gain=0.05, pan=0.35, rev=0.1)
for bar in range(3, 6):
    for b in (0, 2):
        place(kick(), at(bar, b), gain=0.35, rev=0.0)
    for b in (1, 3):
        place(rim(), at(bar, b), gain=0.10, pan=-0.2, rev=0.25)
place(kick(), at(3, 3.5), gain=0.2, rev=0.0)

# 마무리: 브랜드 이름 등장(15.9초)에 맞춘 반짝임 + 18초 마지막 종소리
for k, m in enumerate([77, 81, 84, 88]):
    place(bell(m, 1.0), 15.9 + k * 0.11, gain=0.09, pan=0.4 - k * 0.2, rev=0.5)
for m in (77, 84, 89):
    place(bell(m, 1.8), at(6, 0), gain=0.08, rev=0.6)
place(marimba(77, 1.0), at(6, 0), gain=0.2, pan=0.15, rev=0.4)

# ── 잔향 + 마스터링 ──────────────────────────────────────
ir_n = int(SR * 2.0)
ir_t = np.arange(ir_n) / SR
irL = lowpass(rng.standard_normal(ir_n), 5000) * np.exp(-ir_t / 0.55)
irR = lowpass(rng.standard_normal(ir_n), 5000) * np.exp(-ir_t / 0.55)
irL /= np.sqrt(np.sum(irL ** 2))
irR /= np.sqrt(np.sum(irR ** 2))
L += fftconvolve(REV_L, irL)[:N] * 0.9
R += fftconvolve(REV_R, irR)[:N] * 0.9

mix = np.stack([L, R], axis=1)[: int(SR * LENGTH)]
mix = highpass(mix.T, 30).T  # 너무 낮은 웅웅거림 제거
# 끝 1초 페이드아웃, 시작 20ms 페이드인
t = np.arange(len(mix)) / SR
fade = np.clip((LENGTH - t) / 1.0, 0, 1) * np.clip(t / 0.02, 0, 1)
mix *= fade[:, None]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)  # 부드러운 리미터
mix *= 0.89 / np.max(np.abs(mix))        # 최고점 -1 dBFS

os.makedirs(os.path.dirname(OUT), exist_ok=True)
wavfile.write(OUT, SR, (mix * 32767).astype(np.int16))
rms = 20 * np.log10(np.sqrt(np.mean(mix ** 2)))
print(f'saved {os.path.normpath(OUT)}  {len(mix) / SR:.2f}s  RMS {rms:.1f} dBFS')
