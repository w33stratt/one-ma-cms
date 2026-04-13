import { ModalOptions } from "ngx-bootstrap/modal";
import { BcafModalComponent } from "../components/bcaf-modal/bcaf-modal.component";

export type Zone = 'GREEN' | 'YELLOW' | 'RED' | '';
export const zone = {
  GREEN: {
    text: 'Clean',
    class: 'text-success',
    background: 'bg-grad-green-x'
  },
  YELLOW: {
    text: 'Yellow Zone',
    class: 'text-warning',
    background: 'bg-grad-orange-x'
  },
  RED: {
    text: 'Red Zone',
    class: 'text-danger',
    background: 'bg-grad-orange-x'
  },
}

export const LogoutModalConfig: ModalOptions<BcafModalComponent> = {
  initialState: {
    config: {
      title: 'Logout Aplikasi',
      icon: '../../assets/icons/lock.png',
      description: 'Anda yakin ingin logout aplikasi sekarang?',
      buttonStyle: 'horizontal',
      confirmLabel: 'Logout',
      cancelLabel: 'Cancel',
    },
  },
  class: 'overflow modal-dialog-centered',
};