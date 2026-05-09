import { CommonModule } from '@angular/common';
import { Component, computed, Input, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface SidebarMenuItem {
  category: string;
  label: string;
  icon: string;
  route: string;
  badge?: number;
  active?: boolean;
}

export interface SidebarMenuGroup {
  category: string;
  items: SidebarMenuItem[];
}

export interface SidebarUser {
  name: string;
  role: string;
  initials: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {

  // collapsed = signal(false);

  // toggle() {
  //   this.collapsed.set(!this.collapsed());
  // }

  // @Input() appName!: string;
  // @Input() appSub!: string;
  // @Input() user!: SidebarUser;
  // @Input() flightBadge = 0;
  // @Input() menuItems: SidebarMenuItem[] = [];

  // collapsed = signal(false);

  // toggle() {
  //   this.collapsed.set(!this.collapsed());
  // }

  // navigate(route: string, item: SidebarMenuItem) {
  //   this.menuItems.forEach(m => m.active = false);
  //   item.active = true;
  //   console.log('Navigate to:', route);
  //   // You can replace this with Angular Router navigation
  //   // this.router.navigate([route]);
  // }


  @Input() appName!: string;
  @Input() appSub!: string;
  @Input() user!: SidebarUser;
  @Input() flightBadge = 0;

  private _menuItems = signal<SidebarMenuItem[]>([]);
  
  @Input()
  set menuItems(value: SidebarMenuItem[]) {
    this._menuItems.set(value || []);
  }

  get menuItems() {
    return this._menuItems();
  }

  // ✅ Auto Grouping (Reactive)
  groupedMenu = computed<SidebarMenuGroup[]>(() => {
    const groups: { [key: string]: SidebarMenuItem[] } = {};

    this._menuItems().forEach(item => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }
      groups[item.category].push(item);
    });

    return Object.keys(groups).map(key => ({
      category: key,
      items: groups[key]
    }));
  });

  collapsed = signal(false);

  toggle() {
    this.collapsed.set(!this.collapsed());
  }

  navigate(route: string, item: SidebarMenuItem) {
    this._menuItems().forEach(m => m.active = false);
    item.active = true;
    console.log('Navigate to:', route);
  }

}
