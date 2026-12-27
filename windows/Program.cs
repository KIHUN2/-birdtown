// 버드 킹 윈도우판: 윈도우에 들어 있는 브라우저 엔진(WebView2)으로 game 폴더의 게임을 띄워요.
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace BirdKing
{
    static class Program
    {
        [STAThread]
        static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            string test = null, town = "samsong";
            for (int i = 0; i + 1 < args.Length; i++) { if (args[i] == "--test") test = args[i + 1]; if (args[i] == "--town") town = args[i + 1]; }
            Application.Run(new GameForm(test, town));
        }
    }

    class GameForm : Form
    {
        const string Host = "birdking.example";
        readonly WebView2 view = new WebView2();
        readonly string test, town;
        bool full; Rectangle old; FormWindowState oldState;

        public GameForm(string test, string town)
        {
            this.test = test; this.town = town;
            Text = "버드 킹"; BackColor = Color.FromArgb(18, 30, 44);
            try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
            StartPosition = FormStartPosition.CenterScreen; ClientSize = new Size(1280, 720); MinimumSize = new Size(800, 480);
            if (test == null) WindowState = FormWindowState.Maximized;
            view.Dock = DockStyle.Fill; view.DefaultBackgroundColor = BackColor; Controls.Add(view);
            Load += async (s, e) => { try { await Start(); } catch (Exception x) { Fail(x); } };
        }

        async Task Start()
        {
            string dir = AppDomain.CurrentDomain.BaseDirectory, game = Path.Combine(dir, "game");
            if (!File.Exists(Path.Combine(game, "index.html"))) { Say("게임 파일을 찾지 못했어요.\n압축을 모두 푼 폴더에서 BirdKing.exe를 켜 주세요."); Close(); return; }
            string flags = "--autoplay-policy=no-user-gesture-required --force_high_performance_gpu";
            if (test != null) flags += " --enable-unsafe-swiftshader --ignore-gpu-blocklist";
            string data = test != null ? Path.Combine(test, "data") : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "BirdKing");
            var env = await CoreWebView2Environment.CreateAsync(null, data, new CoreWebView2EnvironmentOptions(flags));
            await view.EnsureCoreWebView2Async(env);
            var w = view.CoreWebView2; var o = w.Settings;
            o.AreDefaultContextMenusEnabled = false; o.IsStatusBarEnabled = false; o.IsZoomControlEnabled = false; o.AreDevToolsEnabled = test != null; o.IsSwipeNavigationEnabled = false; o.IsPinchZoomEnabled = false; o.IsGeneralAutofillEnabled = false; o.IsPasswordAutosaveEnabled = false;
            w.SetVirtualHostNameToFolderMapping(Host, game, CoreWebView2HostResourceAccessKind.Allow);
            w.NewWindowRequested += (s, e) => { e.Handled = true; Open(e.Uri); };
            w.NavigationStarting += (s, e) => { if (!e.Uri.StartsWith("https://" + Host + "/")) { e.Cancel = true; Open(e.Uri); } };
            w.PermissionRequested += (s, e) => { if (e.PermissionKind != CoreWebView2PermissionKind.Geolocation) return; };
            w.ContainsFullScreenElementChanged += (s, e) => SetFull(w.ContainsFullScreenElement);
            w.ProcessFailed += (s, e) => { Log("process failed " + e.ProcessFailedKind); if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) w.Reload(); };
            // F11 이나 Alt+Enter: 전체 화면
            await w.AddScriptToExecuteOnDocumentCreatedAsync("window.__DESKTOP='win';addEventListener('keydown',e=>{if(e.key==='F11'||(e.key==='Enter'&&e.altKey)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)chrome.webview.postMessage('full')}},true)");
            w.WebMessageReceived += (s, e) => { string m = null; try { m = e.TryGetWebMessageAsString(); } catch { } if (m == "full") SetFull(!full); else if (m != null && m.StartsWith("log ")) Log(m); };
            if (test != null) await w.AddScriptToExecuteOnDocumentCreatedAsync("addEventListener('error',e=>chrome.webview.postMessage('log error '+(e.message||'load '+(e.target&&(e.target.src||e.target.href)))),true);addEventListener('unhandledrejection',e=>chrome.webview.postMessage('log reject '+(e.reason&&e.reason.message||e.reason)))");
            // 점검용: 그래픽카드가 없는 컴퓨터라 준비하는 동안 화면 그리기를 멈추고 시간을 재요
            if (test != null) await w.AddScriptToExecuteOnDocumentCreatedAsync("window.__PREP=[];window.__PREPMAX=1200000;(()=>{const o=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.__REAL&&window.__REAL.stage===1?setTimeout(()=>o(f),4000):o(f)})()");
            Log("webview " + env.BrowserVersionString);
            w.Navigate("https://" + Host + "/index.html");
            if (test != null) _ = Test(w);
        }

        void SetFull(bool on)
        {
            if (on == full) return; full = on;
            if (on) { oldState = WindowState; old = RestoreBounds; WindowState = FormWindowState.Normal; FormBorderStyle = FormBorderStyle.None; Bounds = Screen.FromControl(this).Bounds; }
            else { FormBorderStyle = FormBorderStyle.Sizable; if (old.Width > 0) Bounds = old; WindowState = oldState; }
        }

        static void Open(string u) { if (u != null && (u.StartsWith("https://") || u.StartsWith("http://"))) try { Process.Start(new ProcessStartInfo(u) { UseShellExecute = true }); } catch { } }

        void Say(string t) { Log(t); if (test == null) MessageBox.Show(this, t, "버드 킹", MessageBoxButtons.OK, MessageBoxIcon.Information); }

        void Fail(Exception x)
        {
            Log(x.ToString());
            if (x is WebView2RuntimeNotFoundException)
            {
                if (test == null && MessageBox.Show(this, "이 컴퓨터에는 게임을 띄우는 데 필요한 마이크로소프트 WebView2가 없어요.\n마이크로소프트의 설치 페이지를 열까요?\n설치한 뒤 게임을 다시 켜 주세요.", "버드 킹", MessageBoxButtons.YesNo, MessageBoxIcon.Question) == DialogResult.Yes) Open("https://developer.microsoft.com/microsoft-edge/webview2/");
            }
            else Say("게임을 켜지 못했어요.\n\n" + x.Message);
            Close();
        }

        void Log(string t) { if (test == null) return; try { Directory.CreateDirectory(test); File.AppendAllText(Path.Combine(test, "log.txt"), DateTime.Now.ToString("HH:mm:ss ") + t + "\r\n"); } catch { } }

        // 자동 점검: 켜서 동네를 고르고 출발한 뒤 화면을 찍어요
        async Task Test(CoreWebView2 w)
        {
            int n = 0;
            async Task Shot(string name) { using (var f = File.Create(Path.Combine(test, $"{++n}_{name}.png"))) await w.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png, f); Log("shot " + name); }
            async Task<bool> Until(string js, int sec) { for (int i = 0; i < sec; i++) { if (await w.ExecuteScriptAsync(js) == "true") return true; await Task.Delay(1000); } Log("timeout " + js); return false; }
            try
            {
                await Until("!!document.querySelector('#towns button[data-town]')", 60); await Task.Delay(2500); await Shot("title");
                await w.ExecuteScriptAsync($"document.querySelector('#towns button[data-town={town}]').click()");
                Log("ready " + await Until("window.__ready===true&&(!__REAL.on||__REAL.stage===2)&&!(window.__FLY&&__FLY.on)", 1200)); await Shot("choose");
                Log("gl " + await w.ExecuteScriptAsync("(()=>{const g=__game.renderer.getContext(),d=g.getExtension('WEBGL_debug_renderer_info');return [d&&g.getParameter(d.UNMASKED_RENDERER_WEBGL),__REAL.on,__REAL.stage,localStorage.getItem('birdtown-gfx-err')].join(' | ')})()"));
                Log("prep " + await w.ExecuteScriptAsync("JSON.stringify([__REAL.prepMs,__REAL.programs,navigator.hardwareConcurrency,__PREP])"));
                await w.ExecuteScriptAsync(@"(async()=>{const R=[],g0=__game.renderer.getContext(),seen=new Set(),c=document.createElement('canvas'),g=c.getContext('webgl2',{antialias:false});for(const e of ['EXT_color_buffer_float','OES_texture_float_linear'])g.getExtension(e);let n=0;for(const p of __game.renderer.info.programs){const f0=g0.getShaderSource(p.fragmentShader),v0=g0.getShaderSource(p.vertexShader);if(!f0||seen.has(f0+v0))continue;seen.add(f0+v0);const u=(++n)*1e-6+Date.now()%1e5*1e-9;const f=f0.replace(/}\s*$/,'pc_fragColor.r+=float('+u.toFixed(12)+');}');const mk=(t,s)=>{const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);return h};const t=performance.now(),q=g.createProgram();g.attachShader(q,mk(g.VERTEX_SHADER,v0));g.attachShader(q,mk(g.FRAGMENT_SHADER,f));g.linkProgram(q);const ok=g.getProgramParameter(q,g.LINK_STATUS);R.push([Math.round(performance.now()-t),ok,f0.length,(f0.match(/\bfor\s*\(/g)||[]).length,(f0.match(/texture(Lod|Grad)?\s*\(/g)||[]).length,(p.cacheKey.split(',').slice(0,2).join('|')+'#'+p.cacheKey.slice(-60)).replace(/\s+/g,' ')]);if(R.length===1)chrome.webview.postMessage('log first '+(g.getProgramInfoLog(q)||'ok'));await new Promise(r=>setTimeout(r,20))}R.sort((a,b)=>b[0]-a[0]);chrome.webview.postMessage('log shaders '+JSON.stringify(R));window.__SHD=1})()"); await Until("window.__SHD===1", 600);
                await w.ExecuteScriptAsync("document.getElementById('go').click()"); Log("started " + await Until("__game.S.started&&!__FLY.on", 300)); await Task.Delay(9000);
                await w.ExecuteScriptAsync("__INTRO.on&&__INTRO.end()"); await Task.Delay(5000); await Shot("play");
                SetFull(true); await Task.Delay(4000); await Shot("full"); SetFull(false);
                Log("save " + await w.ExecuteScriptAsync("localStorage.getItem('birdtown')")); Log("DONE");
            }
            catch (Exception x) { Log(x.ToString()); }
            Close();
        }
    }
}
