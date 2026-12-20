window.__ModuleLoader__.load({
  id: '@local/dsh-rtl-persian',
  factory(require) {
    'use strict'

    /*__RTL_MIRROR__*/

    const MARK = 'data-dsh-persian-rtl'
    const STYLE_MARK = 'data-dsh-persian-rtl-style'
    const RTL = 'rtl'
    const LTR = 'ltr'
    const AUTO = 'auto'
    const MANAGED_DIRS = new Set([RTL, LTR, AUTO])
    const FA_LANGUAGE = 'fa'
    const APP_RTL_ATTR = 'data-dsh-persian-rtl-app'
    const APP_STYLE_MARK = 'data-dsh-persian-rtl-app-style'
    const OWN_MARK = 'data-dsh-persian-rtl-own'
    const RTL_DIR_VAR = '--dsh-rtl-dir'
    const FA_DICTIONARIES = /*__FA_DICTIONARIES__*/null

    const FA_PRIORITY_NAMESPACES = [
      'common', 'settings.locale', 'sidebar', 'workspace', 'conversation', 'chat', 'settings',
      'pluginManager', 'model', 'command', 'approval', 'question', 'shortcuts', 'fileActions',
      'session-log-download',
    ]

    const APP_RTL_CSS = [
      `html[${APP_RTL_ATTR}] :is(pre, code, kbd, samp, .md-code-block, .xterm, .monaco-editor, .cm-editor, .katex, .katex-display) {`,
      '  direction: ltr !important;',
      '  unicode-bidi: isolate !important;',
      '}',
      `html[${APP_RTL_ATTR}] :is(pre, .md-code-block, .katex-display) {`,
      '  text-align: left !important;',
      '}',
    ].join('\n')

    const EXCLUDED_SELECTOR = [
      'pre', 'code', 'kbd', 'samp', 'textarea', 'script', 'style', 'noscript', 'svg', 'canvas',
      '.md-code-block', '.katex', '.katex-display',
      '[data-code-block-content]', '[data-code-block-banner]',
      '[data-text-interaction-exclude]',
      '[data-composer-chip]', '[data-composer-command]', '[data-composer-quote]', '[data-composer-text-ref]',
    ].join(',')

    const CANDIDATE_SELECTOR = [
      'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'ul', 'ol', 'li', 'blockquote', 'td', 'th',
      '[data-message-bubble]', '[data-composer-input]',
      '[data-variant="think"]',
    ].join(',')

    const SCOPE_SELECTOR = '[data-chat-flow-key], [data-message-bubble], [data-composer-input]'

    const TEXT_BLOCK_CSS = [
      'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'blockquote', 'td', 'th',
      '[data-message-bubble]',
    ].join(',')

    const STYLE_TEXT = [
      `[${MARK}="${RTL}"]:not(ul):not(ol) {`,
      '  text-align: right !important;',
      '}',
      `[${MARK}="${RTL}"] :is(${TEXT_BLOCK_CSS})[${MARK}="${LTR}"] {`,
      '  text-align: left !important;',
      '}',
      `ul[${MARK}="${RTL}"], ol[${MARK}="${RTL}"] {`,
      '  padding-left: 0 !important;',
      '  padding-right: 18px !important;',
      '}',
      `:is(ul, ol)[${MARK}="${RTL}"]:has(> li[${MARK}="${LTR}"]) {`,
      '  padding-left: 18px !important;',
      '}',
      `:is(ul, ol)[${MARK}="${LTR}"]:has(> li[${MARK}="${RTL}"]) {`,
      '  padding-right: 18px !important;',
      '}',
      `:is(ul, ol) ol[${MARK}="${RTL}"] {`,
      '  list-style-position: inside !important;',
      '  padding-right: 0 !important;',
      '}',
      `blockquote[${MARK}="${RTL}"] {`,
      '  border-left: 0 !important;',
      '  border-right: 2px solid var(--dsw-alias-label-caption, currentColor) !important;',
      '  padding-left: 0 !important;',
      '  padding-right: 14px !important;',
      '}',
      `[data-markdown-variant="compact"] blockquote[${MARK}="${RTL}"] {`,
      '  padding-right: 8px !important;',
      '}',
      `[${MARK}="${RTL}"] table {`,
      '  direction: ltr !important;',
      '}',
      `[${MARK}="${RTL}"] :is(pre, code, kbd, samp, .md-code-block, .katex, .katex-display, [data-code-block-content], [data-code-block-banner], [data-text-interaction-exclude]) {`,
      '  direction: ltr !important;',
      '  unicode-bidi: isolate !important;',
      '}',
      `[${MARK}="${RTL}"] :is(pre, .md-code-block, [data-code-block-content], [data-code-block-banner]) {`,
      '  text-align: left !important;',
      '}',
      `[${MARK}="${RTL}"] input[type="checkbox"] {`,
      '  margin: 0 0 0 8px;',
      '}',
    ].join('\n')

    const ARABIC_SCRIPT = /\p{Script=Arabic}/u
    const LATIN_SCRIPT = /\p{Script=Latin}/u
    const LETTER = /\p{Letter}/u
    const ARABIC_TOKEN = /[\p{Script=Arabic}\p{Mark}\u200C]+/gu
    const LATIN_TOKEN = /[\p{Script=Latin}\p{Mark}]+/gu

    /**
     * Remove vowel marks, tatweel, and ZWNJ, then fold Arabic letter variants so
     * Persian and Arabic spellings of common words share one lookup.
     * @param {string} token
     * @returns {string}
     */
    function normalizeArabic(token) {
      return token
        .replace(/[\u200C\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
        .replace(/[\u064A\u0649\u0626]/g, '\u06CC')
        .replace(/\u0643/g, '\u06A9')
        .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
        .replace(/\u0629/g, '\u0647')
        .replace(/\u0624/g, '\u0648')
    }

    const FUNCTION_WORDS = new Set(`
      و در به از که این آن را با برای است هست نیست یک تا بر یا هم شود شده بود باشد کند کرد کن کنید کنم کنیم کنند
      می نمی های ها من تو او ما شما آنها ایشان چه چرا چگونه کجا کی لطفا لطفا باید میتواند میتواند میشود میکند
      میخواهم میخواهیم میخواهد میخوام میخواستم میگم میگه بگم بگی دارد دارم دارند داشت ولی اما نیز دیگر فقط
      همه هر بعد قبل حالا الان اینجا آنجا بله نه خیلی بیشتر کمتر خوب اگر وقتی چون بنابراین همچنین مثلا طبق
      درباره مورد طریق واسه رو توی اگه پس اینکه بدون داخل بیرون بالا پایین سمت طرف مقابل روی زیر بین کنار
      مثل مانند علاوه ضمن توسط بوسیله بهوسیله چطوری چجوری چیه کیه اینو اون اونو اینا اونا چند چقدر چندان
      وقتیکه همین همان خود میشه نمیشه میتونه میتونم نمیتوان نمیشود نمیکند بکن بکنید بده بدید بفرست
      بفرستید بگو بگویید نشان ده بودم بودی بودیم بودید بودند شدم شدی شدیم شدید شدند باشم باشی باشیم باشید
      باشند کردم کردی کردیم کردید کردند فی من علي الي عن مع هذا هذه ذلك تلك الذي التي الذين اللذين ان
      كان كانت يكون تكون لم لن لا ما هل كيف لماذا متى اين نعم ثم او و لكن بل حتى قد لقد ايضا بين بعد قبل
      عند لدى نحو حول خلال بسبب رغم اذا اذ كما حيث مما فيما عليه عليها اليها اليه له لها لهم بها منهم منه
      منها انت انا نحن هم هي هو كنت ليس ليست يمكن يرجى فضلا شكرا مرحبا السلام عليكم هؤلاء اولئك كل بعض
      غير اكثر اقل جدا هنا هناك حين عندما لان لكي الا فقط اي ام
    `.trim().split(/\s+/).map(normalizeArabic))

    /**
     * Decide whether prose has enough Persian/Arabic evidence to read RTL.
     * Script letters carry the base decision; common function words give
     * short Persian sentences with several Latin technical terms a fair vote.
     * @param {string} text
     * @returns {boolean}
     */
    function detectDirection(text) {
      if (typeof text !== 'string' || text === '') return false
      let arabic = 0
      let latin = 0
      for (const ch of text) {
        if (!LETTER.test(ch)) continue
        if (ARABIC_SCRIPT.test(ch)) arabic += 1
        else if (LATIN_SCRIPT.test(ch)) latin += 1
      }
      if (arabic === 0) return false
      const share = arabic / (arabic + latin)
      if (arabic >= 2 && share >= 0.3) return true
      const tokens = text.match(ARABIC_TOKEN) ?? []
      let functionWords = 0
      for (const token of tokens) {
        if (FUNCTION_WORDS.has(normalizeArabic(token))) functionWords += 1
      }
      if (functionWords === 0) return false
      if (functionWords >= 2) return true
      const latinWords = (text.match(LATIN_TOKEN) ?? [])
        .filter(token => Array.from(token).some(ch => LETTER.test(ch) && LATIN_SCRIPT.test(ch)))
        .length
      return latinWords <= 3 || share >= 0.18
    }

    const COMMANDS = new Set(`
      git npm pnpm yarn bun node deno python python3 pip pip3 uv uvx cargo rustc rustup go dotnet java javac
      mvn gradle docker docker-compose kubectl helm terraform curl wget ssh scp rsync ls dir cd pwd cp copy
      mv move rm del erase mkdir md rmdir rd touch cat type echo printf grep findstr find rg sed awk powershell
      pwsh cmd bash sh zsh winget choco scoop composer php artisan code explorer start taskkill tasklist ipconfig
      ping netstat whoami where which set export chmod chown tar zip unzip 7z ffmpeg make cmake ninja tsc eslint
      prettier jest vitest playwright pytest django-admin flask rails bundle gem flutter dart swift xcodebuild
      adb aws gcloud az gh glab heroku vercel netlify wrangler get-childitem get-content set-location
      invoke-webrequest invoke-restmethod remove-item new-item copy-item move-item get-process stop-process
      start-process select-string get-command where-object foreach-object write-output write-host
    `.trim().split(/\s+/))

    /**
     * Detect plain-text code so pasted snippets are not moved to the right just
     * because they contain Persian string literals or comments.
     * @param {string} text
     * @returns {boolean}
     */
    function looksLikeCode(text) {
      const lines = text.split(/\r?\n/).filter(line => line.trim() !== '')
      if (lines.length === 0) return false
      if (/^(?:```|~~~)/.test(lines[0].trim())) return true
      let codeLines = 0
      for (const raw of lines) {
        const line = raw.trim()
        if (/^(?:\/\/|\/\*|\*|--\s|<!--|#\s|#!)/.test(line)
          || /[{};]\s*$/.test(line)
          || /^\s{2,}\S/.test(raw)
          || /(?:=>|::|!=|===|!==|\+\+|&&|\|\|)/.test(line)
          || /^\s*"[^"]+"\s*:/.test(line)
          || /^(?:const|let|var|function|class|def|import|from|return|if|for|while|switch|case|try|catch|async|await|public|private|SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|using|namespace|interface|type)\b/.test(line)) {
          codeLines += 1
        }
      }
      return codeLines >= Math.max(1, Math.ceil(lines.length * 0.5))
    }

    /**
     * Skip plain-text input that is a command, path, URL, slash command, or
     * code snippet. Rendered Markdown code never reaches this heuristic: its
     * elements are excluded structurally before direction detection.
     * @param {string} text
     * @returns {boolean}
     */
    function looksLikeCommand(text) {
      const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
      if (lines.length === 0) return false
      const first = lines[0]
      if (/^(?:PS\s+)?[A-Za-z]:[\\/]/.test(first)) return true
      if (/^(?:\.{1,2}[\\/]|~[\\/]|\/)[\w.@-]/.test(first)) return true
      if (/^(?:\$|>|#|PS>|PS\s+[^>]+>)\s+/.test(first)) return true
      if (/^(?:https?|ftp):\/\/\S+$/i.test(first)) return true
      if (/^\/[a-z][\w-]*(?:\s|$)/i.test(first)) return true
      const firstWord = first.split(/\s+/)[0].toLowerCase()
      if (COMMANDS.has(firstWord)) return true
      return looksLikeCode(text)
    }

    /**
     * Collect visible natural-language text from one block while dropping
     * inline code, highlighted code, math, and atomic composer chips.
     * A list item skips its nested lists because those items own their own
     * direction.
     * @param {Element} root
     * @returns {string}
     */
    function extractText(root) {
      const parts = []
      const skipNestedLists = root.tagName === 'LI'
      const visit = (node, isRoot) => {
        if (node.nodeType === 3) {
          parts.push(node.nodeValue ?? '')
          return
        }
        if (node.nodeType !== 1) return
        if (!isRoot) {
          if (node.matches(EXCLUDED_SELECTOR)) return
          if (node.getAttribute('aria-hidden') === 'true') return
          if (skipNestedLists && (node.tagName === 'UL' || node.tagName === 'OL')) return
        }
        for (let child = node.firstChild; child !== null; child = child.nextSibling) visit(child, false)
      }
      visit(root, true)
      return parts.join('')
    }

    /**
     * Locate the collapsed reasoning preview text in the host's disclosure row
     * without relying on hashed CSS-module classes. Its wrapper exists even
     * when a settled preview is hidden, and remains after streaming ends.
     * @param {Element} root - the `[data-variant="think"]` row root
     * @returns {Element | null}
     */
    function findThinkSummary(root) {
      const row = root.querySelector('[data-disclosure-row]')
      if (row === null || row.lastElementChild === null) return null
      const content = row.lastElementChild.firstElementChild
      if (content === null || content.children.length < 3) return null
      return content.lastElementChild
    }

    /**
     * @param {Element} el
     * @returns {boolean}
     */
    function isCandidate(el) {
      if (!el || el.nodeType !== 1) return false
      if (!el.matches(CANDIDATE_SELECTOR)) return false
      if (!el.closest(SCOPE_SELECTOR)) return false
      if (el.matches('[data-message-bubble]')) return true
      const bubble = el.closest('[data-message-bubble]')
      if (bubble !== null && bubble !== el) return false
      if (el.matches('[data-composer-input]')) return true
      const composer = el.closest('[data-composer-input]')
      if (composer !== null && el.tagName !== 'P') return false
      if (el.closest(EXCLUDED_SELECTOR) !== null) return false
      return true
    }

    /** @param {Node} node @returns {Element | null} */
    function closestCandidate(node) {
      let el = node.nodeType === 1 ? node : node.parentElement
      while (el !== null && el !== document.documentElement) {
        if (isCandidate(el)) return el
        el = el.parentElement
      }
      return null
    }

    function isPersianLocale(active) {
      return typeof active === 'string' && /^fa(?:-|$)/i.test(active)
    }

    /**
     * Decide whether the first-run Persian selection is safe. Only a ready
     * Host settings snapshot with no explicit preference (neither resolved nor
     * in the raw user layer) qualifies; otherwise a saved selection from
     * another browser or an earlier visit must win.
     * @param {{ status?: string, value?: unknown, user?: unknown } | null | undefined} snapshot
     * @returns {boolean}
     */
    function shouldAutoSelectPersian(snapshot) {
      if (snapshot === null || snapshot === undefined || snapshot.status !== 'ready') return false
      const value = snapshot.value
      const user = snapshot.user
      const hasValuePreference = value !== null && typeof value === 'object'
        && value.preference !== undefined
      const hasUserPreference = user !== null && typeof user === 'object'
        && Object.prototype.hasOwnProperty.call(user, 'preference')
      return !hasValuePreference && !hasUserPreference
    }

    /**
     * Select Persian once for a genuinely fresh profile/document, but never
     * overwrite a saved Host language choice. The durable locale preference is
     * shared by all authenticated browsers; localStorage is intentionally not
     * used as an authority. A loading settings scope is watched until its
     * first ready or unavailable snapshot.
     * @param {object} ctx
     */
    function installPersianFirstRun(ctx) {
      if (ctx.configForms === undefined || typeof ctx.configForms.get !== 'function') return
      let form
      try { form = ctx.configForms.get('locale') } catch (error) { return }
      if (form === undefined || form === null || typeof form.getSnapshot !== 'function') return

      ctx.effect(() => {
        let stopped = false
        let unsubscribe = null
        const consider = () => {
          if (stopped) return
          let snapshot
          try { snapshot = form.getSnapshot() } catch (error) { return }
          if (snapshot === null || snapshot === undefined || snapshot.status === 'loading') return
          stopped = true
          if (unsubscribe !== null) {
            unsubscribe()
            unsubscribe = null
          }
          if (shouldAutoSelectPersian(snapshot)) {
            try { ctx.locale.setLocale(FA_LANGUAGE) } catch (error) { /* leave the choice to Settings */ }
          }
        }
        consider()
        if (!stopped && typeof form.subscribe === 'function') {
          try { unsubscribe = form.subscribe(consider) } catch (error) { /* no live scope */ }
        }
        return () => {
          stopped = true
          if (unsubscribe !== null) {
            try { unsubscribe() } catch (error) { /* already unloaded */ }
            unsubscribe = null
          }
        }
      }, 'dsh-rtl-persian: first-run Persian selection')
    }

    /**
     * Add Persian to the shared Language selector and register the bundled
     * dictionaries through the documented per-locale language-pack API.
     * One batch is registered immediately so the main surfaces switch
     * together; the rest is spread over tasks to keep activation responsive.
     * @param {object} ctx
     */
    function installPersianLanguage(ctx) {
      ctx.effect(() => {
        try {
          return ctx.locale.addLanguage({ id: FA_LANGUAGE, label: 'فارسی', fallback: 'en' })
        } catch (error) {
          if (/already registered/i.test(String(error && error.message))) return () => {}
          throw error
        }
      }, 'dsh-rtl-persian: Persian language')

      if (FA_DICTIONARIES !== null) {
        ctx.effect(() => {
          const queue = []
          for (const ns of FA_PRIORITY_NAMESPACES) {
            if (Object.prototype.hasOwnProperty.call(FA_DICTIONARIES, ns)) queue.push([ns, FA_DICTIONARIES[ns]])
          }
          for (const [ns, dict] of Object.entries(FA_DICTIONARIES)) {
            if (!FA_PRIORITY_NAMESPACES.includes(ns)) queue.push([ns, dict])
          }
          const disposers = []
          let stopped = false
          let timer = null
          const registerOne = () => {
            const entry = queue.shift()
            if (entry === undefined) return
            try {
              disposers.push(ctx.locale.register(entry[0], FA_LANGUAGE, entry[1]))
            } catch (error) {
              // Another installed language pack may already own this (namespace, fa) pair.
            }
          }
          for (let n = 0; n < 12 && queue.length > 0; n += 1) registerOne()
          const drain = () => {
            timer = null
            if (stopped) return
            for (let n = 0; n < 12 && queue.length > 0; n += 1) registerOne()
            if (queue.length > 0) timer = setTimeout(drain, 0)
          }
          if (queue.length > 0) timer = setTimeout(drain, 0)
          return () => {
            stopped = true
            if (timer !== null) clearTimeout(timer)
            for (const dispose of disposers.splice(0)) {
              try { dispose() } catch (error) { /* already unloaded */ }
            }
          }
        }, 'dsh-rtl-persian: Persian dictionaries')
      }

      installPersianFirstRun(ctx)

    }

    /**
     * The frame's two column drag handles receive their resting position as an
     * inline `left`. Inline styles are not covered by stylesheet mirroring, so
     * while the RTL layout is active move each handle to the mirrored `right`
     * inset and keep following React's inline updates. Elements with other
     * `data-side` values (spinners, tooltips, width controls) are untouched.
     * @returns {{ start: () => void, stop: () => void }}
     */
    function createHandleMirror() {
      const selector = '[data-side="sidebar"], [data-side="rightbar"]'
      const adjusted = new Map()
      let observer = null
      let pointerState = null

      const onPointerDown = (event) => {
        if (event.button !== 0) return
        const target = event.target
        if (!(target instanceof Element) || !target.matches(selector)) return
        pointerState = { pointerId: event.pointerId, originX: event.clientX }
      }
      const mirrorPointerX = (event) => {
        const state = pointerState
        if (state === null || event.pointerId !== state.pointerId) return
        // DSH's frame adds physical dx to the sidebar width (and subtracts it
        // from the rightbar width). Under RTL the opposite drag direction must
        // produce the same growth, so reflect clientX around the drag origin.
        const mirrored = state.originX - (event.clientX - state.originX)
        if (mirrored === event.clientX) return
        try {
          Object.defineProperty(event, 'clientX', { configurable: true, enumerable: true, value: mirrored })
        } catch (error) { /* a native event that does not allow shadowing */ }
      }
      const onPointerMove = (event) => {
        if (pointerState !== null && event.pointerId === pointerState.pointerId) mirrorPointerX(event)
      }
      const onPointerUp = (event) => {
        if (pointerState === null || event.pointerId !== pointerState.pointerId) return
        mirrorPointerX(event)
        pointerState = null
      }
      const onPointerCancel = (event) => {
        if (pointerState !== null && event.pointerId === pointerState.pointerId) pointerState = null
      }

      const flip = (el) => {
        if (!(el instanceof HTMLElement) || !el.matches(selector) || el.style === undefined) return
        const left = el.style.getPropertyValue('left')
        if (left === '' || left === 'auto') return
        if (!adjusted.has(el)) adjusted.set(el, left)
        el.style.setProperty('left', 'auto', 'important')
        el.style.setProperty('right', left, 'important')
      }
      const scan = (node) => {
        if (node === null || node === undefined || node.nodeType !== 1) return
        if (node.matches(selector)) flip(node)
        for (const el of node.querySelectorAll(selector)) flip(el)
      }

      return {
        start() {
          if (observer !== null) return
          scan(document.documentElement)
          observer = new MutationObserver((records) => {
            for (const record of records) {
              if (record.type === 'attributes') {
                if (record.target.matches(selector)) flip(record.target)
              } else if (record.type === 'childList') {
                for (const added of record.addedNodes) scan(added)
              }
            }
          })
          observer.observe(document.documentElement, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['style'],
          })
          window.addEventListener('pointerdown', onPointerDown, true)
          window.addEventListener('pointermove', onPointerMove, true)
          window.addEventListener('pointerup', onPointerUp, true)
          window.addEventListener('pointercancel', onPointerCancel, true)
          window.addEventListener('lostpointercapture', onPointerCancel, true)
        },
        stop() {
          window.removeEventListener('pointerdown', onPointerDown, true)
          window.removeEventListener('pointermove', onPointerMove, true)
          window.removeEventListener('pointerup', onPointerUp, true)
          window.removeEventListener('pointercancel', onPointerCancel, true)
          window.removeEventListener('lostpointercapture', onPointerCancel, true)
          pointerState = null
          if (observer !== null) {
            observer.disconnect()
            observer = null
          }
          for (const [el, originalLeft] of adjusted) {
            if (!el.isConnected) continue
            const currentRight = el.style.getPropertyValue('right')
            el.style.removeProperty('right')
            el.style.removeProperty('left')
            const restored = currentRight !== '' ? currentRight : originalLeft
            if (restored !== '') el.style.setProperty('left', restored)
          }
          adjusted.clear()
        },
      }
    }

    /**
     * While Persian is the active UI language, mirror the whole shell: the
     * frame's grid columns flip natively under dir=rtl and each existing
     * stylesheet is replaced with a cascade-equivalent logical-property copy.
     * Selecting another UI language restores the original stylesheets and the
     * previous root direction; the per-message RTL enhancer keeps working.
     * @param {object} ctx
     */
    function installPersianLayout(ctx) {
      const root = document.documentElement
      const style = document.createElement('style')
      style.setAttribute(OWN_MARK, '')
      style.setAttribute(APP_STYLE_MARK, '')
      style.textContent = APP_RTL_CSS
      const previousDir = root.getAttribute('dir')
      const previousDirVar = root.style.getPropertyValue(RTL_DIR_VAR)
      const previousDirPriority = root.style.getPropertyPriority(RTL_DIR_VAR)
      let activeRtl = false
      let mirror = null
      const handleMirror = createHandleMirror()

      const applyLayout = (enabled) => {
        if (enabled === activeRtl) return
        activeRtl = enabled
        if (enabled) {
          root.setAttribute('dir', 'rtl')
          root.setAttribute(APP_RTL_ATTR, '')
          root.style.setProperty(RTL_DIR_VAR, '-1')
          if (mirror === null) {
            mirror = createMirror()
            mirror.start()
            handleMirror.start()
          }
        } else {
          handleMirror.stop()
          if (mirror !== null) {
            mirror.stop()
            mirror = null
          }
          root.style.removeProperty(RTL_DIR_VAR)
          if (previousDirVar !== '') root.style.setProperty(RTL_DIR_VAR, previousDirVar, previousDirPriority)
          root.removeAttribute(APP_RTL_ATTR)
          if (previousDir === null) root.removeAttribute('dir')
          else root.setAttribute('dir', previousDir)
        }
      }

      ctx.effect(() => {
        if (document.head !== null) document.head.appendChild(style)
        else root.appendChild(style)
        const syncLayout = () => {
          let active = 'en'
          try { active = ctx.locale.getLocale().active } catch (error) { /* keep layout LTR */ }
          applyLayout(isPersianLocale(active))
        }
        const unsubscribe = ctx.locale.subscribe(syncLayout)
        syncLayout()
        return () => {
          unsubscribe()
          applyLayout(false)
          style.remove()
        }
      }, 'dsh-rtl-persian: Persian app layout')

    }

    /**
     * Install the DOM enhancer. Nothing is mutated before this runs.
     * @param {object} ctx
     */
    function install(ctx) {
      const ownerDocument = document
      const style = ownerDocument.createElement('style')
      style.setAttribute(STYLE_MARK, '')
      style.setAttribute(OWN_MARK, '')
      style.textContent = STYLE_TEXT

      const pending = new Set()
      const managed = new Set()
      const previousDirs = new WeakMap()
      let flushScheduled = false
      let observer = null
      let disposed = false

      function setManaged(el, dir) {
        if (!previousDirs.has(el)) previousDirs.set(el, el.getAttribute('dir'))
        managed.add(el)
        if (el.getAttribute(MARK) !== dir) el.setAttribute(MARK, dir)
        if (el.getAttribute('dir') !== dir) el.setAttribute('dir', dir)
      }

      function applyDirection(el) {
        if (el.matches('[data-variant="think"]')) {
          const summary = findThinkSummary(el)
          if (summary !== null) {
            setManaged(summary, detectDirection(extractText(summary)) ? RTL : LTR)
          }
          return
        }
        if (el.matches('[data-composer-input]')) {
          setManaged(el, AUTO)
          return
        }
        const inComposer = el.closest('[data-composer-input]') !== null
        if (inComposer) {
          const text = extractText(el)
          const hasCommandChip = el.querySelector('[data-composer-command]') !== null
          const forceLtr = hasCommandChip || looksLikeCommand(text)
          const rtl = !forceLtr && detectDirection(text)
          setManaged(el, rtl ? RTL : forceLtr ? LTR : AUTO)
          return
        }
        const text = extractText(el)
        if (el.matches('[data-message-bubble]')) {
          const rtl = !looksLikeCommand(text) && detectDirection(text)
          setManaged(el, rtl ? RTL : LTR)
          return
        }
        setManaged(el, detectDirection(text) ? RTL : LTR)
      }

      function requestFlush() {
        if (disposed || flushScheduled) return
        flushScheduled = true
        queueMicrotask(flush)
      }

      function flush() {
        flushScheduled = false
        if (disposed) return
        const batch = Array.from(pending)
        pending.clear()
        for (const el of batch) {
          if (!el.isConnected || !isCandidate(el)) continue
          applyDirection(el)
        }
        for (const el of managed) {
          if (el.isConnected) continue
          managed.delete(el)
          previousDirs.delete(el)
        }
      }

      function enqueueElement(el) {
        if (disposed || el === null || el.nodeType !== 1 || !el.isConnected) return
        const scope = el.closest(SCOPE_SELECTOR)
        if (scope === null) return
        let cur = el
        while (cur !== null) {
          if (isCandidate(cur)) pending.add(cur)
          if (cur === scope) break
          cur = cur.parentElement
        }
        if (pending.size > 0) requestFlush()
      }

      function enqueueTree(node) {
        if (disposed || node === null) return
        if (node.nodeType === 3) {
          enqueueElement(node.parentElement)
          return
        }
        if (node.nodeType !== 1) return
        if (isCandidate(node)) enqueueElement(node)
        for (const el of node.querySelectorAll(CANDIDATE_SELECTOR)) {
          if (isCandidate(el)) enqueueElement(el)
        }
      }

      function onMutations(records) {
        if (disposed) return
        for (const record of records) {
          if (record.type === 'characterData') {
            enqueueElement(record.target.parentElement)
            continue
          }
          if (record.type === 'childList') {
            if (record.target.nodeType === 1) enqueueElement(record.target)
            for (const added of record.addedNodes) enqueueTree(added)
            continue
          }
          if (record.type === 'attributes') {
            const el = record.target
            if (el.nodeType !== 1) continue
            if (record.attributeName !== 'dir' && record.attributeName !== MARK) {
              enqueueElement(el)
              continue
            }
            const dir = el.getAttribute('dir')
            const mark = el.getAttribute(MARK)
            if (dir === mark && MANAGED_DIRS.has(mark)) continue
            if (managed.has(el) || mark !== null || dir !== null) enqueueElement(el)
          }
        }
      }

      function start() {
        if (ownerDocument.head !== null) ownerDocument.head.appendChild(style)
        else ownerDocument.documentElement.appendChild(style)
        observer = new MutationObserver(onMutations)
        observer.observe(ownerDocument.documentElement, {
          subtree: true,
          childList: true,
          characterData: true,
          attributes: true,
          attributeFilter: ['dir', MARK, 'data-preview', 'data-streaming'],
        })
        for (const el of ownerDocument.querySelectorAll(CANDIDATE_SELECTOR)) {
          if (isCandidate(el)) pending.add(el)
        }
        flush()
      }

      function dispose() {
        if (disposed) return
        disposed = true
        if (observer !== null) observer.disconnect()
        observer = null
        pending.clear()
        for (const el of managed) {
          const prior = previousDirs.get(el)
          if (prior === undefined || prior === null) el.removeAttribute('dir')
          else el.setAttribute('dir', prior)
          el.removeAttribute(MARK)
        }
        managed.clear()
        style.remove()
      }

      ctx.effect(() => {
        start()
        return dispose
      })
      installPersianLanguage(ctx)
      installPersianLayout(ctx)
    }

    return {
      inject: ['locale', 'configForms'],
      apply(ctx) {
        install(ctx)
      },
      __internals: {
        detectDirection,
        looksLikeCommand,
        looksLikeCode,
        normalizeArabic,
        extractText,
        isPersianLocale,
        shouldAutoSelectPersian,
        transformDecl,
        mirrorSheet,
        FA_DICTIONARIES,
        EXCLUDED_SELECTOR,
        CANDIDATE_SELECTOR,
        SCOPE_SELECTOR,
        MARK,
        STYLE_MARK,
      },
    }
  },
})
