import "clsx";
import { w as attr, x as ensure_array_like, y as attr_class } from "../../chunks/index.js";
import { e as escape_html } from "../../chunks/context.js";
function ToDo($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let todoItem = "";
    let todoList = [];
    $$renderer2.push(`<div class="todoInput"><form><input type="text"${attr("value", todoItem)}/> <button type="submit">Add</button></form> <form><button type="submit">Reset</button></form></div> <div class="todo-list"><ul><!--[-->`);
    const each_array = ensure_array_like(todoList);
    for (let index = 0, $$length = each_array.length; index < $$length; index++) {
      let item = each_array[index];
      $$renderer2.push(`<li><button type="button">×</button> <input type="checkbox"${attr("checked", item.done, true)}/> <span${attr_class("", void 0, { "done": item.done })}>${escape_html(item.text)}</span></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div>`);
  });
}
function _page($$renderer) {
  $$renderer.push(`<h1>To-Do List</h1> `);
  ToDo($$renderer);
  $$renderer.push(`<!---->`);
}
export {
  _page as default
};
