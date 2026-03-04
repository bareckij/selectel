import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type MenuItem = {
  id: number;
  label: string;
  value: number;
  selected: boolean;
};

type MenuSection = {
  id: number;
  title: string;
  items: MenuItem[];
};

@Component({
  selector: 'app-menu-page',
  imports: [RouterLink],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.css',
})
export class MenuPageComponent {
  protected readonly sections: MenuSection[] = [
    {
      id: 1,
      title: 'Тип 1',
      items: [
        { id: 1, label: 'Item 1', value: 20, selected: false },
        { id: 2, label: 'Item 2', value: 30, selected: false },
        { id: 3, label: 'Item 3', value: 40, selected: false },
        { id: 4, label: 'Item 4', value: 50, selected: false },
      ],
    },
    {
      id: 2,
      title: 'Тип 2',
      items: [
        { id: 1, label: 'Item 1', value: 15, selected: false },
        { id: 2, label: 'Item 2', value: 25, selected: false },
        { id: 3, label: 'Item 3', value: 35, selected: false },
        { id: 4, label: 'Item 4', value: 45, selected: false },
      ],
    },
  ];

  protected activeSectionId = this.sections[0].id;

  protected setActiveSection(sectionId: number): void {
    this.activeSectionId = sectionId;
  }

  protected get activeSection(): MenuSection {
    return this.sections.find((section) => section.id === this.activeSectionId) ?? this.sections[0];
  }

  protected onSelect(itemId: number, checked: boolean): void {
    const item = this.activeSection.items.find((menuItem) => menuItem.id === itemId);
    if (!item) {
      return;
    }

    item.selected = checked;
  }

  protected get selectedItems(): MenuItem[] {
    return this.activeSection.items.filter((item) => item.selected);
  }

  protected get selectedCount(): number {
    return this.selectedItems.length;
  }

  protected get selectedTotalValue(): number {
    return this.selectedItems.reduce((sum, item) => sum + item.value, 0);
  }
}
