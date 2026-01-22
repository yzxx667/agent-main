'use client';

import React, { useRef, useEffect, useCallback } from 'react';
import { useEntityRelationStore } from '../../stores/entityRelationStore';
import { getCurrentSelection, clearSelection } from '../../utils/textSelection';
import styles from './index.module.css';

interface TextRendererProps {
  content: string;
  onTextSelect?: (selection: { start: number; end: number; text: string }) => void;
  onEntityClick?: (entityId: string) => void;
  onEntityHover?: (entityId: string | null) => void;
}

const TextRenderer: React.FC<TextRendererProps> = ({
  content,
  onTextSelect,
  onEntityClick,
  onEntityHover
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // 从Store获取实体数据
  const {
    entities,
    hoveredEntityId,
    selectedEntityId,
    setTextSelection,
    setHoveredEntity,
    setSelectedEntity
  } = useEntityRelationStore();

  // 处理文本选择
  const handleTextSelection = useCallback(() => {
    const selection = getCurrentSelection();
    if (selection && selection.text.length > 0) {
      setTextSelection({
        start: selection.start,
        end: selection.end,
        text: selection.text,
        isValid: true
      });
      onTextSelect?.(selection);
    } else {
      setTextSelection(null);
    }
  }, [setTextSelection, onTextSelect]);

  // 处理鼠标抬起事件（文本选择完成）
  const handleMouseUp = useCallback((event: React.MouseEvent) => {
    // 延迟处理，确保选择已完成
    setTimeout(() => {
      handleTextSelection();
    }, 10);
  }, [handleTextSelection]);

  // 处理实体点击
  const handleEntityClick = useCallback((entityId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    clearSelection();
    setSelectedEntity(entityId);
    onEntityClick?.(entityId);
  }, [setSelectedEntity, onEntityClick]);

  // 处理实体悬停
  const handleEntityMouseEnter = useCallback((entityId: string) => {
    setHoveredEntity(entityId);
    onEntityHover?.(entityId);
  }, [setHoveredEntity, onEntityHover]);

  const handleEntityMouseLeave = useCallback(() => {
    setHoveredEntity(null);
    onEntityHover?.(null);
  }, [setHoveredEntity, onEntityHover]);

  // 渲染带有实体高亮的文本
  const renderTextWithEntities = useCallback(() => {
    if (!content || entities.length === 0) {
      return <span>{content}</span>;
    }

    // 按位置排序实体
    const sortedEntities = [...entities]
      .filter(entity => entity.visible)
      .sort((a, b) => a.start - b.start);

    const parts: React.ReactNode[] = [];
    let lastEnd = 0;

    sortedEntities.forEach((entity, index) => {
      // 添加实体前的普通文本
      if (entity.start > lastEnd) {
        parts.push(
          <span key={`text-${lastEnd}-${entity.start}`}>
            {content.slice(lastEnd, entity.start)}
          </span>
        );
      }

      // 添加实体高亮
      const isHovered = hoveredEntityId === entity.id;
      const isSelected = selectedEntityId === entity.id;

      parts.push(
        <span
          key={`entity-${entity.id}`}
          className={`${styles.entity} ${isHovered ? styles.entityHovered : ''} ${isSelected ? styles.entitySelected : ''}`}
          style={{
            backgroundColor: entity.color + '40', // 40% 透明度
            borderColor: entity.color
          }}
          onClick={(e) => handleEntityClick(entity.id, e)}
          onMouseEnter={() => handleEntityMouseEnter(entity.id)}
          onMouseLeave={handleEntityMouseLeave}
          title={`${entity.labelName}: ${entity.text}`}
        >
          {entity.text}
        </span>
      );

      lastEnd = Math.max(lastEnd, entity.end);
    });

    // 添加最后的普通文本
    if (lastEnd < content.length) {
      parts.push(
        <span key={`text-${lastEnd}-end`}>
          {content.slice(lastEnd)}
        </span>
      );
    }

    return parts;
  }, [content, entities, hoveredEntityId, selectedEntityId, handleEntityClick, handleEntityMouseEnter, handleEntityMouseLeave]);

  return (
    <div
      ref={containerRef}
      className={styles.textContainer}
      data-text-container="true"
      onMouseUp={handleMouseUp}
    >
      <div className={styles.textContent}>
        {renderTextWithEntities()}
      </div>
    </div>
  );
};

export default TextRenderer;