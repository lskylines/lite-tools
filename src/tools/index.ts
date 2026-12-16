import type { Tool } from './types'

export const tools: Tool[] = [
  {
    id: 'token-generator',
    name: 'Token / 密码生成器',
    path: '/token-generator',
    category: '计算类',
    description: '按长度与字符集实时生成高强度随机字符串或密码，支持一键刷新与复制。',
    keywords: ['token', 'password', '密码', '随机', '字符串', '密钥', '安全'],
    component: () => import('./token-generator/TokenGenerator.vue'),
  },
  {
    id: 'json-formatter',
    name: 'JSON 格式化与校验器',
    path: '/json-formatter',
    category: '校验转换类',
    description: '实时格式化与压缩 JSON，精准提示语法错误位置并支持一键复制。',
    keywords: ['json', 'format', 'lint', '校验', '格式化', '压缩', '美化'],
    component: () => import('./json-formatter/JsonFormatter.vue'),
  },
  {
    id: 'qr-code-generator',
    name: '二维码生成器',
    path: '/qr-code-generator',
    category: '生成类',
    description: '输入链接或文本即时绘制高清二维码，可配置颜色、容错级别并下载 PNG。',
    keywords: ['qr', 'qrcode', '二维码', '扫码', 'canvas', 'png', '链接'],
    component: () => import('./qr-code-generator/QrCodeGenerator.vue'),
  },
]

export function findToolById(id: string): Tool | undefined {
  return tools.find(tool => tool.id === id)
}

export function findToolByPath(path: string): Tool | undefined {
  return tools.find(tool => tool.path === path)
}
