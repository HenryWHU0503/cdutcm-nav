import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDialogStore = defineStore('dialog', () => {
  const visible = ref(false)
  const title = ref('')
  const content = ref('')

  const msgs: Record<string, { content?: string; icon?: string; code?: string }> = {
    联系方式: { content: '邮件地址：i@henry.city' },
    小胡的公众号: { content: '公众号名称：小胡同学的记事本' },
    趣智校园: { content: '网站无法直接跳转小程序，直接打开“趣智校园”小程序即可' },
  }

  function show() {
    visible.value = true
  }

  function close() {
    visible.value = false
    title.value = ''
    content.value = ''
  }

  function showMsg(name: string) {
    const item = msgs[name]
    if (item) {
      title.value = `<i class="${item.icon || (item.code ? 'fa-solid fa-qrcode' : 'fa-solid fa-comment-dots')} fa-space"></i><span>${name}</span>`
      content.value = `${item.content || ''}${item.code ? `(<strong><a onclick="dialog.phone('${item.code}')">点击直接打开</a></strong>)` : ''}`
    } else {
      // 未在 msgs 中预定义的条目也正常弹窗，给出通用提示
      title.value = `<i class="fa-solid fa-comment-dots fa-space"></i><span>${name}</span>`
      content.value = '该功能正在开发中，敬请期待～'
    }
    show()
  }

  function phone(code: string) {
    window.open(code, '_blank')
  }

  return { visible, title, content, show, close, showMsg, phone }
})
