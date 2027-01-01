import React from "react";

if (Number.parseInt(React.version.split(".")[0], 10) < 19) {
    const message = document.createElement("div");

    message.style.cssText = `      
        padding: 20px;
        background: #F6F8FA;
        color: #343541;       
        font-size: 16px;
        white-space: pre-wrap;      
    `;

    message.textContent = `
REQUIRES REACT 19

dash-mantine-components v3 requires:
- Dash 4.5 or later
- React 19.2.4 or later


1. Set the React version in your app:

   import dash
   dash._dash_renderer._set_react_version("19.2.4")

   app = dash.Dash()
   
2.  Or set the REACT_VERSION environment variable when running your app

   REACT_VERSION=19.2.4 python app.py

Your app is currently using React ${React.version}.
For more information, see https://www.dash-mantine-components.com/migration
`;

    document.body.prepend(message);
}



import AreaChart from './components/charts/AreaChart';
import BarChart from './components/charts/BarChart';
import BubbleChart from './components/charts/BubbleChart';
import CompositeChart from './components/charts/CompositeChart';
import DonutChart from './components/charts/DonutChart';
import LineChart from './components/charts/LineChart';
import PieChart from './components/charts/PieChart';
import RadarChart from './components/charts/RadarChart';
import ScatterChart from './components/charts/ScatterChart';
import Sparkline from './components/charts/Sparkline';
import Affix from './components/core/Affix';
import Alert from './components/core/Alert';
import Anchor from './components/core/Anchor';
import AspectRatio from './components/core/AspectRatio';
import Badge from './components/core/Badge';
import Blockquote from './components/core/Blockquote';
import Box from './components/core/Box';
import Breadcrumbs from './components/core/Breadcrumbs';
import Burger from './components/core/Burger';
import Center from './components/core/Center';
import Code from './components/core/Code';
import Collapse from './components/core/Collapse';
import ColorSchemeToggle from './components/core/ColorSchemeToggle';
import Container from './components/core/Container';
import Divider from './components/core/Divider';
import Drawer from './components/core/drawer/Drawer';
import DrawerStack from './components/core/drawer/DrawerStack';
import ManagedDrawer from './components/core/drawer/ManagedDrawer';
import Fieldset from './components/core/Fieldset';
import Flex from './components/core/Flex';
import FloatingWindow from './components/core/floating-window/FloatingWindow';
import FloatingWindowResizeHandle from './components/core/floating-window/FloatingWindowResizeHandle';
import FunnelChart from './components/charts/FunnelChart';
import Group from './components/core/Group';
import Heatmap from './components/charts/Heatmap';
import Highlight from './components/core/Highlight';
import Indicator from './components/core/Indicator';
import InputWrapper from './components/core/input/InputWrapper';
import Kbd from './components/core/Kbd';
import Loader from './components/core/Loader';
import LoadingOverlay from './components/core/LoadingOverlay';
import Mark from './components/core/Mark';
import Marquee from './components/core/Marquee';
import Modal from './components/core/modal/Modal';
import ModalStack from './components/core/modal/ModalStack';
import ManagedModal from './components/core/modal/ManagedModal';
import NavLink from './components/core/navlink/NavLink';
import NumberFormatter from './components/core/NumberFormatter';
import Overlay from './components/core/Overlay';
import OverflowList from './components/core/OverflowList';
import Pagination from './components/core/Pagination';
import Paper from './components/core/Paper';
import Pill from './components/core/Pill';
import Rating from './components/core/Rating';
import RingProgress from './components/core/RingProgress';
import RollingNumber from './components/core/RollingNumber';
import ScrollArea from './components/core/scrollarea/ScrollArea';
import ScrollAreaAutosize from './components/core/scrollarea/ScrollAreaAutosize';
import Scroller from './components/core/Scroller';
import SegmentedControl from './components/core/SegmentedControl';
import SimpleGrid from './components/core/SimpleGrid';
import Skeleton from './components/core/Skeleton';
import Space from './components/core/Space';
import Spoiler from './components/core/Spoiler';
import Splitter from './components/core/splitter/Splitter';
import SplitterPane from './components/core/splitter/SplitterPane';
import Stack from './components/core/Stack';
import Switch from './components/core/Switch';
import Text from './components/core/Text';
import ThemeIcon from './components/core/ThemeIcon';
import Title from './components/core/Title';
import Tree from './components/core/Tree';
import VisuallyHidden from './components/core/VisuallyHidden';
import Accordion from './components/core/accordion/Accordion';
import AccordionControl from './components/core/accordion/AccordionControl';
import AccordionItem from './components/core/accordion/AccordionItem';
import AccordionPanel from './components/core/accordion/AccordionPanel';
import AppShell from './components/core/appshell/AppShell';
import AppShellAside from './components/core/appshell/AppShellAside';
import AppShellFooter from './components/core/appshell/AppShellFooter';
import AppShellHeader from './components/core/appshell/AppShellHeader';
import AppShellMain from './components/core/appshell/AppShellMain';
import AppShellNavbar from './components/core/appshell/AppShellNavbar';
import AppShellSection from './components/core/appshell/AppShellSection';
import Avatar from './components/core/avatar/Avatar';
import AvatarGroup from './components/core/avatar/AvatarGroup';
import ActionIcon from './components/core/button/ActionIcon';
import ActionIconGroup from './components/core/button/ActionIconGroup';
import Button from './components/core/button/Button';
import ButtonGroup from './components/core/button/ButtonGroup';
import CopyButton from './components/core/button/CopyButton';
import CustomCopyButton from './components/core/button/CustomCopyButton';
import UnstyledButton from './components/core/button/UnstyledButton';
import Toggle from './components/core/button/Toggle';
import Card from './components/core/card/Card';
import CardSection from './components/core/card/CardSection';
import Checkbox from './components/core/checkbox/Checkbox';
import CheckboxGroup from './components/core/checkbox/CheckboxGroup';
import CheckboxCard from './components/core/checkbox/CheckboxCard';
import CheckboxIndicator from './components/core/checkbox/CheckboxIndicator';
import Chip from './components/core/chip/Chip';
import ColorInput from './components/core/color/ColorInput';
import ColorPicker from './components/core/color/ColorPicker';
import Autocomplete from './components/core/combobox/Autocomplete';
import MultiSelect from './components/core/combobox/MultiSelect';
import Select from './components/core/combobox/Select';
import TagsInput from './components/core/combobox/TagsInput';
import Grid from './components/core/grid/Grid';
import GridCol from './components/core/grid/GridCol';
import HoverCard from './components/core/hovercard/HoverCard';
import HoverCardDropdown from './components/core/hovercard/HoverCardDropdown';
import HoverCardTarget from './components/core/hovercard/HoverCardTarget';
import BackgroundImage from './components/core/image/BackgroundImage';
import Image from './components/core/image/Image';
import JsonInput from './components/core/input/JsonInput';
import MaskInput from './components/core/input/MaskInput';
import NumberInput from './components/core/input/NumberInput';
import PasswordInput from './components/core/input/PasswordInput';
import PinInput from './components/core/input/PinInput';
import TextInput from './components/core/input/TextInput';
import Textarea from './components/core/input/Textarea';
import List from './components/core/list/List';
import ListItem from './components/core/list/ListItem';
import Menu from './components/core/menu/Menu';
import MenuDivider from './components/core/menu/MenuDivider';
import MenuDropdown from './components/core/menu/MenuDropdown';
import MenuItem from './components/core/menu/MenuItem';
import MenuLabel from './components/core/menu/MenuLabel';
import MenuTarget from './components/core/menu/MenuTarget';
import SubMenu from './components/core/menu/SubMenu';
import SubMenuDropdown from './components/core/menu/SubMenuDropdown';
import SubMenuItem from './components/core/menu/SubMenuItem';
import SubMenuTarget from './components/core/menu/SubMenuTarget';
import Popover from './components/core/popover/Popover';
import PopoverDropdown from './components/core/popover/PopoverDropdown';
import PopoverTarget from './components/core/popover/PopoverTarget';
import Progress from './components/core/progress/Progress';
import ProgressLabel from './components/core/progress/ProgressLabel';
import ProgressRoot from './components/core/progress/ProgressRoot';
import ProgressSection from './components/core/progress/ProgressSection';
import Radio from './components/core/radio/Radio';
import RadioGroup from './components/core/radio/RadioGroup';
import RadioIndicator from './components/core/radio/RadioIndicator';
import RadioCard from './components/core/radio/RadioCard';
import RangeSlider from './components/core/slider/RangeSlider';
import SemiCircleProgress from './components/core/SemiCircleProgress';
import Slider from './components/core/slider/Slider';
import Stepper from './components/core/stepper/Stepper';
import StepperCompleted from './components/core/stepper/StepperCompleted';
import StepperStep from './components/core/stepper/StepperStep';
import Table from './components/core/table/Table';
import TableCaption from './components/core/table/TableCaption';
import TableTbody from './components/core/table/TableTbody';
import TableTd from './components/core/table/TableTd';
import TableTfoot from './components/core/table/TableTfoot';
import TableTh from './components/core/table/TableTh';
import TableThead from './components/core/table/TableThead';
import TableScrollContainer from './components/core/table/TableScrollContainer';
import TableTr from './components/core/table/TableTr';
import Tabs from './components/core/tabs/Tabs';
import TabsList from './components/core/tabs/TabsList';
import TabsPanel from './components/core/tabs/TabsPanel';
import TabsTab from './components/core/tabs/TabsTab';
import Timeline from './components/core/timeline/Timeline';
import TimelineItem from './components/core/timeline/TimelineItem';
import Toolbar from './components/core/toolbar/Toolbar';
import ToolbarDivider from './components/core/toolbar/ToolbarDivider';
import ToolbarGroup from './components/core/toolbar/ToolbarGroup';
import ToolbarToggle from './components/core/toolbar/ToolbarToggle';
import ToolbarToggleGroup from './components/core/toolbar/ToolbarToggleGroup';
import ToolbarToggleItem from './components/core/toolbar/ToolbarToggleItem';
import FloatingTooltip from './components/core/tooltip/FloatingTooltip';
import Tooltip from './components/core/tooltip/Tooltip';
import Tour from './components/core/Tour';
import DateInput from './components/dates/DateInput';
import DatePicker from './components/dates/DatePicker';
import DatePickerInput from './components/dates/DatePickerInput';
import DateTimePicker from './components/dates/DateTimePicker';
import InlineDateTimePicker from './components/dates/InlineDateTimePicker';
import DatesProvider from './components/dates/DatesProvider';
import MiniCalendar from './components/dates/MiniCalendar';
import MonthPickerInput from './components/dates/MonthPickerInput';
import YearPickerInput from './components/dates/YearPickerInput';
import TimeGrid from './components/dates/TimeGrid';
import TimeInput from './components/dates/TimeInput';
import TimePicker from './components/dates/TimePicker';
import Carousel from './components/extensions/carousel/Carousel';
import CarouselSlide from './components/extensions/carousel/CarouselSlide';
import CodeHighlight from './components/extensions/codehighlight/CodeHighlight';
import CodeHighlightTabs from './components/extensions/codehighlight/CodeHighlightTabs';
import InlineCodeHighlight from './components/extensions/codehighlight/InlineCodeHighlight';
import JsonViewer from './components/extensions/codehighlight/JsonViewer';
import Lightbox from './components/extensions/lightbox/Lightbox';
import Notification from './components/extensions/notifications/Notification';
import NotificationProvider from './components/extensions/notifications/NotificationProvider';
import NotificationContainer, {
    appNotifications,
} from './components/extensions/notifications/NotificationContainer';
import NavigationProgress from './components/extensions/nprogress/NavigationProgress';
import NavigationProgressProvider from './components/extensions/nprogress/NavigationProgressProvider';
import MantineProvider from './components/styles/MantineProvider';
import ChipGroup from './components/core/chip/ChipGroup';
import RichTextEditor from './components/extensions/richtexteditor/RichTextEditor';
import { getEditor } from './utils/editorRegistry';
import Schedule from './components/extensions/schedule/Schedule';
import ResourcesSchedule from './components/extensions/schedule/ResourcesSchedule';
import Typography from './components/styles/Typography';
import DirectionProvider from './components/styles/DirectionProvider';
import TableOfContents from "./components/core/TableOfContents"


export {
    Accordion,
    AccordionControl,
    AccordionItem,
    AccordionPanel,
    ActionIcon,
    ActionIconGroup,
    Affix,
    Alert,
    Anchor,
    AppShell,
    AppShellAside,
    AppShellFooter,
    AppShellHeader,
    AppShellMain,
    AppShellNavbar,
    AppShellSection,
    AreaChart,
    AspectRatio,
    Autocomplete,
    Avatar,
    AvatarGroup,
    BackgroundImage,
    Badge,
    BarChart,
    Blockquote,
    Box,
    Breadcrumbs,
    BubbleChart,
    Burger,
    Button,
    ButtonGroup,
    CopyButton,
    CustomCopyButton,
    Card,
    CardSection,
    Carousel,
    CarouselSlide,
    Center,
    Checkbox,
    CheckboxGroup,
    CheckboxCard,
    CheckboxIndicator,
    Chip,
    ChipGroup,
    Code,
    CodeHighlight,
    CodeHighlightTabs,
    ColorSchemeToggle,
    InlineCodeHighlight,
    JsonViewer,
    Collapse,
    ColorInput,
    ColorPicker,
    CompositeChart,
    Container,
    DateInput,
    DatePicker,
    DatePickerInput,
    DateTimePicker,
    DatesProvider,
    Divider,
    DonutChart,
    Drawer,
    DrawerStack,
    ManagedDrawer,
    Fieldset,
    Flex,
    FloatingWindow,
    FloatingWindowResizeHandle,
    FloatingTooltip,
    FunnelChart,
    Grid,
    GridCol,
    Group,
    Heatmap,
    Highlight,
    HoverCard,
    HoverCardDropdown,
    HoverCardTarget,
    InlineDateTimePicker,
    Image,
    Indicator,
    InputWrapper,
    JsonInput,
    Kbd,
    LineChart,
    List,
    ListItem,
    Loader,
    LoadingOverlay,
    MiniCalendar,
    MantineProvider,
    Mark,
    Marquee,
    MaskInput,
    Menu,
    MenuDivider,
    MenuDropdown,
    MenuItem,
    MenuLabel,
    MenuTarget,
    Schedule,
    ResourcesSchedule,
    SubMenu,
    SubMenuDropdown,
    SubMenuItem,
    SubMenuTarget,
    Modal,
    ManagedModal,
    ModalStack,
    MonthPickerInput,
    MultiSelect,
    NavLink,
    NavigationProgress,
    NavigationProgressProvider,
    Notification,
    NotificationProvider,
    NotificationContainer,
    Lightbox,
    NumberFormatter,
    NumberInput,
    Overlay,
    OverflowList,
    Pagination,
    Paper,
    PasswordInput,
    PieChart,
    Pill,
    PinInput,
    Popover,
    PopoverDropdown,
    PopoverTarget,
    Progress,
    ProgressLabel,
    ProgressRoot,
    ProgressSection,
    RadarChart,
    Radio,
    RadioGroup,
    RadioIndicator,
    RadioCard,
    RangeSlider,
    Rating,
    RingProgress,
    RollingNumber,
    SemiCircleProgress,
    ScatterChart,
    ScrollArea,
    ScrollAreaAutosize,
    Scroller,
    SegmentedControl,
    Select,
    SimpleGrid,
    Skeleton,
    Slider,
    Space,
    Sparkline,
    Spoiler,
    Splitter,
    SplitterPane,
    Stack,
    Stepper,
    StepperCompleted,
    StepperStep,
    Switch,
    TableOfContents,
    Table,
    TableCaption,
    TableTbody,
    TableTd,
    TableTfoot,
    TableTh,
    TableThead,
    TableTr,
    TableScrollContainer,
    Tabs,
    TabsList,
    TabsPanel,
    TabsTab,
    TagsInput,
    Text,
    TextInput,
    Textarea,
    ThemeIcon,
    TimeGrid,
    TimeInput,
    TimePicker,
    Timeline,
    TimelineItem,
    Title,
    Toggle,
    Toolbar,
    ToolbarDivider,
    ToolbarGroup,
    ToolbarToggle,
    ToolbarToggleGroup,
    ToolbarToggleItem,
    Tree,
    Tooltip,
    Tour,
    UnstyledButton,
    VisuallyHidden,
    YearPickerInput,
     RichTextEditor,
     getEditor,
     Typography,
     appNotifications,
     DirectionProvider,
};
