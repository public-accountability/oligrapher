import { preventBackspaceNavigation } from "../../app/util/helpers"

function pressKey(target: HTMLElement, key: string): KeyboardEvent {
  target.addEventListener("keydown", preventBackspaceNavigation)
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
  target.dispatchEvent(event)
  target.removeEventListener("keydown", preventBackspaceNavigation)
  return event
}

test("Backspace edits annotation text", () => {
  const editor = document.createElement("div")
  editor.setAttribute("contenteditable", "true")
  editor.className = "ck-editor__editable"
  const text = document.createElement("p")
  text.textContent = "annotation"
  editor.appendChild(text)
  document.body.appendChild(editor)

  expect(pressKey(text, "Backspace").defaultPrevented).toBe(false)
  expect(pressKey(editor, "Backspace").defaultPrevented).toBe(false)

  editor.remove()
})

test("Backspace still edits inputs, textareas, and open editors", () => {
  const input = document.createElement("input")
  const textarea = document.createElement("textarea")
  const select = document.createElement("select")
  const openEditor = document.createElement("div")
  openEditor.classList.add("editor-open")
  document.body.append(input, textarea, select, openEditor)

  expect(pressKey(input, "Backspace").defaultPrevented).toBe(false)
  expect(pressKey(textarea, "Backspace").defaultPrevented).toBe(false)
  expect(pressKey(select, "Backspace").defaultPrevented).toBe(false)
  expect(pressKey(openEditor, "Backspace").defaultPrevented).toBe(false)

  input.remove()
  textarea.remove()
  select.remove()
  openEditor.remove()
})

test("Backspace outside text fields is still cancelled", () => {
  const background = document.createElement("div")
  document.body.appendChild(background)

  expect(pressKey(background, "Backspace").defaultPrevented).toBe(true)

  background.remove()
})

test("other keys are not cancelled", () => {
  const background = document.createElement("div")
  document.body.appendChild(background)

  expect(pressKey(background, "Delete").defaultPrevented).toBe(false)
  expect(pressKey(background, "ArrowLeft").defaultPrevented).toBe(false)

  background.remove()
})
