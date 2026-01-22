'use client';

import React from 'react';
import { Button, Space, Typography, Card, Divider } from 'antd';
import Link from 'next/link';
import styles from './page.module.css';

const { Title, Paragraph, Text } = Typography;

const TestPage: React.FC = () => {
  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Title level={2}>实体关系标注系统 - 测试页面</Title>
        <Paragraph>
          这是一个测试页面，用于验证各个组件和功能的正常工作。
        </Paragraph>

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Card size="small" title="API接口测试">
            <Space wrap>
              <Button
                type="primary"
                onClick={() => window.open('/api/labeleditor/getTask/task_001', '_blank')}
              >
                测试获取任务接口
              </Button>
              <Button
                onClick={() => window.open('/api/labeleditor/getLabels/task_001', '_blank')}
              >
                测试获取标签接口
              </Button>
              <Button
                onClick={() => window.open('/api/labeleditor/getTaskResult/task_001', '_blank')}
              >
                测试获取结果接口
              </Button>
            </Space>
          </Card>

          <Card size="small" title="文本标注功能测试">
            <Space wrap>
              <Link href="/annotation/task_001">
                <Button type="primary">
                  测试完整标注功能 (task_001)
                </Button>
              </Link>
              <Link href="/annotation/task_002">
                <Button>
                  测试约束验证 (task_002)
                </Button>
              </Link>
            </Space>
            <Divider />
            <Paragraph>
              <Text strong>测试步骤：</Text>
              <ol>
                <li>打开标注页面</li>
                <li>在文本中选择一段文字</li>
                <li>从弹出的标签面板中选择实体标签</li>
                <li>查看实体是否正确高亮显示</li>
                <li>点击已标注的实体查看选中效果</li>
                <li>在实体列表中删除实体</li>
                <li>测试重叠实体的处理</li>
              </ol>
            </Paragraph>
          </Card>

          <Card size="small" title="功能特性">
            <Paragraph>
              <Text strong>第4章实现的功能：</Text>
              <ul>
                <li>✅ 可交互的文本渲染</li>
                <li>✅ 文本选择和范围获取</li>
                <li>✅ 实体高亮显示和标注</li>
                <li>✅ 实体标签选择面板</li>
                <li>✅ 实体的编辑和删除</li>
                <li>✅ 重叠检测和错误处理</li>
                <li>✅ 完整的用户交互体验</li>
              </ul>
            </Paragraph>
          </Card>

          <Card size="small" title="开发说明">
            <Paragraph>
              <ul>
                <li>基于第3章的组件和状态管理基础</li>
                <li>使用原生DOM API进行文本选择</li>
                <li>通过Zustand管理复杂的交互状态</li>
                <li>支持实体的增删改查操作</li>
                <li>提供完整的错误处理和用户反馈</li>
                <li>保持与现有项目的一致性</li>
              </ul>
            </Paragraph>
          </Card>
        </Space>
      </Card>
    </div>
  );
};

export default TestPage;