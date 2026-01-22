/**
 * 节点选择器组件
 * 
 * 显示所有可添加的节点类型，点击后进入放置模式
 */
'use client';

import React from 'react';
import { nodeRegistry } from '@/lib/workflow/nodeRegistry';
import { NodeType } from '@/lib/workflow/types';
import { useWorkflowStore } from '@/stores/workflowStore';

interface NodeSelectorProps {
  /** 选择节点后的回调 */
  onSelect?: () => void;
}

/**
 * 节点选择器
 * 显示所有可添加的节点列表
 */
export const NodeSelector: React.FC<NodeSelectorProps> = ({ onSelect }) => {
  const startPlacingNode = useWorkflowStore((state) => state.startPlacingNode);

  // 获取所有可添加的节点（排除开始节点，因为一般只有一个）
  const availableNodes = React.useMemo(() => {
    const allConfigs = nodeRegistry.getAll();
    // 过滤掉开始节点（开始节点一般只有一个）
    return allConfigs.filter((config) => config.type !== NodeType.START);
  }, []);

  // 处理节点点击
  const handleNodeClick = (type: NodeType) => {
    startPlacingNode(type);
    onSelect?.();
  };

  return (
    <div className="w-64 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      {/* 标题 */}
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
        <h3 className="text-sm font-medium text-gray-700">选择节点</h3>
      </div>

      {/* 节点列表 */}
      <div className="p-2 max-h-80 overflow-y-auto">
        {availableNodes.map((config) => (
          <div
            key={config.type}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer hover:bg-blue-50 transition-colors"
            onClick={() => handleNodeClick(config.type)}
          >
            {/* 节点图标 */}
            <span className="text-lg text-gray-600">{config.icon}</span>
            
            {/* 节点信息 */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-800">
                {config.label}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {config.description}
              </div>
            </div>
          </div>
        ))}

        {availableNodes.length === 0 && (
          <div className="text-center text-gray-400 py-4 text-sm">
            暂无可添加的节点
          </div>
        )}
      </div>
    </div>
  );
};

