<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#080d17">
<meta name="description" content="Vôlei Fênix Digital — aprenda, pratique e desafie seus conhecimentos sobre vôlei.">
<title>Desafios Fênix | Vôlei Fênix Digital</title>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{--black:#080d17;--dark:#101a2a;--blue:#142b49;--gold:#d6ad58;--gold2:#f0d38e;--white:#f7f7f4;--muted:#aab2bf;--line:rgba(240,211,142,.18);--green:#7bd6a3;--red:#ff8585}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:radial-gradient(circle at 80% 0%,#183354 0,transparent 32rem),var(--black);color:var(--white);font-family:Manrope,Arial,sans-serif;min-height:100vh}
button,input{font:inherit}
button{cursor:pointer}
.wrap{width:min(1120px,92%);margin:auto}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:20px 0;border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--white)}
.brand-logo{width:52px;height:52px;object-fit:contain;border-radius:12px;flex:0 0 auto}
.brand strong{font:700 24px 'Barlow Condensed';letter-spacing:.6px}
.brand small{display:block;color:var(--muted);font-size:10px;letter-spacing:2px;text-transform:uppercase}
.top-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.top a.back{color:var(--gold2);text-decoration:none;font-size:13px;font-weight:700}
.hero{padding:48px 0 28px;max-width:860px}
.eyebrow{color:var(--gold2);font-size:11px;font-weight:800;letter-spacing:3px;text-transform:uppercase}
.hero h1{font:800 clamp(42px,8vw,76px)/.94 'Barlow Condensed';margin:14px 0}
.hero h1 span{color:var(--gold)}
.hero p{color:var(--muted);line-height:1.8;max-width:650px}
.stats{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}
.stat{padding:10px 14px;background:#ffffff08;border:1px solid var(--line);border-radius:12px;color:var(--muted);font-size:12px}
.stat b{color:var(--gold2);font-size:16px;margin-right:5px}

/* Auth & Ranking */
.auth-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 18px;margin-top:22px;background:linear-gradient(145deg,#112036,#0c1522);border:1px solid var(--line);border-radius:16px}
.auth-info{font-size:13px;color:var(--muted)}
.auth-info b{color:var(--gold2)}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:15px;margin:32px 0 16px;flex-wrap:wrap}
.section-head h2{font:700 32px 'Barlow Condensed';margin:0}
.section-head p{margin:4px 0 0;color:var(--muted);font-size:12px}
.games{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.game{background:linear-gradient(145deg,#14243a,#0d1522);border:1px solid var(--line);border-radius:18px;padding:21px;position:relative;overflow:hidden;transition:.2s}
.game:hover{transform:translateY(-4px);border-color:#d6ad5880;box-shadow:0 15px 35px #0005}
.game:before{content:'';position:absolute;width:150px;height:150px;border-radius:50%;background:#d6ad580c;right:-45px;top:-55px}
.game .ico{font-size:30px}
.game h3{font:700 25px 'Barlow Condensed';margin:12px 0 6px}
.game p{color:var(--muted);font-size:12px;line-height:1.65;min-height:40px}
.meta{display:flex;gap:8px;flex-wrap:wrap;margin:13px 0}
.tag{font-size:10px;color:var(--gold2);border:1px solid var(--line);padding:5px 8px;border-radius:20px}
.btn{border:0;border-radius:10px;padding:11px 16px;background:linear-gradient(135deg,var(--gold2),var(--gold));color:#17130b;font-weight:800;font-size:12px}
.btn.secondary{background:#ffffff0b;border:1px solid var(--line);color:var(--gold2)}
.btn:disabled{opacity:.45;cursor:not-allowed}
.panel{display:none;margin:22px 0 40px;padding:24px;background:#101a2a;border:1px solid var(--line);border-radius:18px}
.panel.active{display:block}
.panel-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.panel h2{font:700 30px 'Barlow Condensed';margin:0}
.muted{color:var(--muted)}
.question{font-size:18px;font-weight:800;line-height:1.5;margin:22px 0 16px}
.answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.answer{background:#ffffff08;border:1px solid #ffffff1a;border-radius:12px;padding:14px;color:var(--white);text-align:left;font-size:13px}
.answer:hover:not(:disabled){border-color:var(--gold)}
.answer.correct{border-color:var(--green);background:#7bd6a31a}
.answer.wrong{border-color:var(--red);background:#ff85851a}
.feedback{min-height:25px;margin:14px 0;color:var(--gold2);font-size:13px;font-weight:700}
.progress{height:6px;background:#ffffff12;border-radius:8px;overflow:hidden;margin:15px 0}
.progress span{display:block;height:100%;background:var(--gold);width:0;transition:.3s}
.scoreline{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:var(--muted);font-size:12px}
.result{text-align:center;padding:18px}
.result .big{font-size:48px}
.result h3{font:700 32px 'Barlow Condensed';margin:8px}
.result p{color:var(--muted)}

/* Caça-Palavras Fênix */
.ws-header{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0;padding:12px 14px;background:#ffffff08;border:1px solid var(--line);border-radius:12px;font-size:13px}
.ws-timer{color:var(--gold2);font-weight:800;font-variant-numeric:tabular-nums}
.ws-layout{display:grid;grid-template-columns:1fr 240px;gap:18px;align-items:start;margin-top:14px}
.ws-grid-wrap{overflow-x:auto;padding-bottom:6px}
.ws-grid{display:grid;gap:4px;user-select:none;touch-action:manipulation;width:fit-content;margin:auto}
.ws-cell{width:34px;height:34px;display:grid;place-items:center;background:#0c1523;border:1px solid rgba(255,255,255,.12);border-radius:6px;color:var(--white);font-weight:800;font-size:14px;padding:0;transition:.12s}
.ws-cell:hover{border-color:var(--gold)}
.ws-cell.start{background:var(--gold);color:#111;border-color:#fff}
.ws-cell.found{background:rgba(123,214,163,.22);border-color:var(--green);color:var(--green)}
.ws-words{background:#0c1523;border:1px solid var(--line);border-radius:12px;padding:14px}
.ws-words h4{margin:0 0 10px;font:700 18px 'Barlow Condensed';letter-spacing:.6px;color:var(--gold2)}
.ws-words ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.ws-words li{font-size:13px;font-weight:700;padding:7px 10px;border-radius:8px;background:#ffffff08;color:var(--white)}
.ws-words li.done{color:var(--green);text-decoration:line-through;background:rgba(123,214,163,.12)}

/* Ranking Table */
.rank-box{background:linear-gradient(145deg,#14243a,#0d1522);border:1px solid var(--line);border-radius:18px;padding:20px;margin:20px 0
