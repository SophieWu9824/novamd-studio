import { AIAction } from "../types";

// 本地文本处理函数，替代Gemini AI服务
export const processContentWithAI = async (content: string, action: AIAction): Promise<string> => {
  // 添加处理延迟，模拟API调用
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

  try {
    switch (action) {
      case 'polish':
        return polishText(content);
      case 'summarize':
        return summarizeText(content);
      case 'expand':
        return expandText(content);
      case 'fix_grammar':
        return fixGrammar(content);
      default:
        return content;
    }
  } catch (error) {
    console.error("Text Processing Error:", error);
    throw error;
  }
};

// 润色文本：改善格式和表达
const polishText = (content: string): string => {
  let polished = content;
  
  // 改善标题格式
  polished = polished.replace(/^# (.*$)/gim, (match, p1) => {
    return `# ${p1.trim()}`;
  });
  
  polished = polished.replace(/^## (.*$)/gim, (match, p1) => {
    return `## ${p1.trim()}`;
  });
  
  // 改善列表格式
  polished = polished.replace(/^\- (.*)$/gim, (match, p1) => {
    return `- ${p1.trim()}`;
  });
  
  // 改善引用格式
  polished = polished.replace(/^\> (.*)$/gim, (match, p1) => {
    return `> ${p1.trim()}`;
  });
  
  // 改善段落格式，确保段落间有空行
  polished = polished.replace(/\n\n+/g, '\n\n');
  
  // 移除多余的空格
  polished = polished.replace(/[ \t]+/g, ' ');
  
  return polished;
};

// 总结文本：提取关键内容
const summarizeText = (content: string): string => {
  const lines = content.split('\n');
  const summaryLines: string[] = [];
  
  // 提取标题
  const headings = lines.filter(line => line.startsWith('#'));
  if (headings.length > 0) {
    summaryLines.push(...headings.slice(0, 3)); // 最多保留3个标题
  }
  
  // 提取重要句子（包含特定关键词的句子）
  const importantKeywords = ['important', 'key', 'main', 'primary', 'essential', 'critical', 'significant'];
  const importantSentences = lines.filter(line => {
    const lowerLine = line.toLowerCase();
    return importantKeywords.some(keyword => lowerLine.includes(keyword)) && 
           line.length > 10 && 
           !line.startsWith('#') && 
           !line.startsWith('>') && 
           !line.startsWith('```');
  });
  
  if (importantSentences.length > 0) {
    summaryLines.push(...importantSentences.slice(0, 2)); // 最多保留2个重要句子
  }
  
  // 提取列表项
  const listItems = lines.filter(line => line.trim().startsWith('-') || line.trim().startsWith('1.'));
  if (listItems.length > 0) {
    summaryLines.push(...listItems.slice(0, 5)); // 最多保留5个列表项
  }
  
  // 如果没有提取到内容，则创建一个基本总结
  if (summaryLines.length === 0) {
    const nonEmptyLines = lines.filter(line => line.trim().length > 0);
    if (nonEmptyLines.length > 0) {
      summaryLines.push(nonEmptyLines[0]); // 第一行
      if (nonEmptyLines.length > 1) {
        summaryLines.push(nonEmptyLines[Math.floor(nonEmptyLines.length / 2)]); // 中间行
      }
      if (nonEmptyLines.length > 2) {
        summaryLines.push(nonEmptyLines[nonEmptyLines.length - 1]); // 最后一行
      }
    }
  }
  
  return summaryLines.join('\n\n');
};

// 扩展文本：添加更多细节
const expandText = (content: string): string => {
  let expanded = content;
  const lines = content.split('\n');
  
  // 为标题添加更多描述
  expanded = expanded.replace(/^# (.*$)/gim, (match, p1) => {
    return `# ${p1}\n\nThis section explores the key aspects of ${p1.toLowerCase()}.`;
  });
  
  expanded = expanded.replace(/^## (.*$)/gim, (match, p1) => {
    return `## ${p1}\n\nIn this part, we will delve into ${p1.toLowerCase()} and its various components.`;
  });
  
  // 扩展列表项
  expanded = expanded.replace(/^\- (.*)$/gim, (match, p1) => {
    return `- ${p1}\n  - This aspect is particularly important because it contributes to the overall understanding of the topic.`;
  });
  
  // 扩展简短段落
  expanded = expanded.replace(/^(?!#|>|\-|\d+\.|```)(.{1,50})$/gim, (match, p1) => {
    if (p1.trim().length > 0) {
      return `${p1} This is a crucial point that deserves further consideration and exploration.`;
    }
    return match;
  });
  
  return expanded;
};

// 修正语法和拼写错误
const fixGrammar = (content: string): string => {
  let fixed = content;
  
  // 修正常见拼写错误
  const commonMisspellings: { [key: string]: string } = {
    'teh': 'the',
    'adn': 'and',
    'recieve': 'receive',
    'beleive': 'believe',
    'occured': 'occurred',
    'occuring': 'occurring',
    'seperate': 'separate',
    'definately': 'definitely',
    'neccessary': 'necessary',
    'accomodate': 'accommodate',
    'begining': 'beginning',
    'comming': 'coming',
    'goverment': 'government',
    'wich': 'which',
    'thier': 'their',
    'yourselfs': 'yourselves',
    'it\'s': 'its',
    'its\'': 'it\'s'
  };
  
  // 应用拼写修正
  Object.entries(commonMisspellings).forEach(([incorrect, correct]) => {
    const regex = new RegExp(`\\b${incorrect}\\b`, 'gi');
    fixed = fixed.replace(regex, correct);
  });
  
  // 修正标点符号前的空格
  fixed = fixed.replace(/\s+([.,;:!?])/g, '$1');
  
  // 修正句子开头的大写
  fixed = fixed.replace(/([.!?]\s+)([a-z])/g, (match, p1, p2) => {
    return p1 + p2.toUpperCase();
  });
  
  // 修正多个空格
  fixed = fixed.replace(/\s{2,}/g, ' ');
  
  // 修正段落格式
  fixed = fixed.replace(/\n{3,}/g, '\n\n');
  
  return fixed;
};