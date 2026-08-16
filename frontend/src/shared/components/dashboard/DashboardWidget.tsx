import React from 'react';
import { View, Text } from 'react-native';
import { WidgetContainer } from './WidgetContainer';
import { WidgetHeader } from './WidgetHeader';
import { DashboardWidget as WidgetType } from '../../../modules/dashboard/types';
import { useAppTheme } from '@/theme/ThemeProvider';

interface DashboardWidgetProps {
  widget: WidgetType;
  children: React.ReactNode;
}

export function DashboardWidget({ widget, children }: DashboardWidgetProps) {
  const { theme } = useAppTheme();

  return (
    <WidgetContainer>
      <WidgetHeader 
        title={widget.title}
        subtitle={widget.subtitle}
        icon={widget.icon}
        color={widget.color}
        onPin={widget.supportsPin ? () => {} : undefined}
        onCollapse={widget.supportsCollapse ? () => {} : undefined}
      />
      <View style={{ marginTop: 8 }}>
        {children}
      </View>
    </WidgetContainer>
  );
}
