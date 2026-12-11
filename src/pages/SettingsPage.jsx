import { useState } from 'react';
import {
  Grid,
  Column,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TextInput,
  Button,
  InlineNotification,
  Toggle,
  RadioButtonGroup,
  RadioButton,
  Tile,
} from '@carbon/react';
import { Settings } from '@carbon/icons-react';
import { useTheme } from '../contexts/ThemeContext';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import './SettingsPage.scss';

const NOTIFICATION_ITEMS = [
  { key: 'email', label: 'Email notifications' },
  { key: 'sms', label: 'SMS notifications' },
  { key: 'claims', label: 'Claim updates' },
  { key: 'payments', label: 'Payment reminders' },
];

export default function SettingsPage() {
  const { isDark, setLightTheme, setDarkTheme } = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    claims: true,
    payments: true,
  });

  const handleProfileChange = (field) => (event) => {
    setSaved(false);
    setProfile((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <Grid fullWidth className="settings-page">
      <PortalPageHeader icon={Settings} title="Settings" subtitle="Manage your account preferences" />

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <Tabs
            selectedIndex={selectedTab}
            onChange={({ selectedIndex }) => setSelectedTab(selectedIndex)}
          >
            <TabList aria-label="Account settings sections">
              <Tab>Profile</Tab>
              <Tab>Notifications</Tab>
              <Tab>Appearance</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <form className="settings-panel" onSubmit={handleSave}>
                  {saved && (
                    <InlineNotification
                      kind="success"
                      lowContrast
                      title="Saved"
                      subtitle="Your profile has been updated."
                      onCloseButtonClick={() => setSaved(false)}
                    />
                  )}
                  <TextInput
                    id="settings-name"
                    labelText="Name"
                    autoComplete="name"
                    value={profile.name}
                    onChange={handleProfileChange('name')}
                  />
                  <TextInput
                    id="settings-email"
                    type="email"
                    labelText="Email"
                    autoComplete="email"
                    value={profile.email}
                    onChange={handleProfileChange('email')}
                  />
                  <TextInput
                    id="settings-phone"
                    type="tel"
                    labelText="Phone"
                    autoComplete="tel"
                    value={profile.phone}
                    onChange={handleProfileChange('phone')}
                  />
                  <Button type="submit">Save</Button>
                </form>
              </TabPanel>
              <TabPanel>
                <div className="settings-panel">
                  {NOTIFICATION_ITEMS.map(({ key, label }) => (
                    <Toggle
                      key={key}
                      id={`settings-toggle-${key}`}
                      labelText={label}
                      labelA="Off"
                      labelB="On"
                      toggled={notifications[key]}
                      onToggle={(checked) =>
                        setNotifications((current) => ({ ...current, [key]: checked }))
                      }
                    />
                  ))}
                </div>
              </TabPanel>
              <TabPanel>
                <div className="settings-panel">
                  <RadioButtonGroup
                    legendText="Theme"
                    name="settings-theme"
                    valueSelected={isDark ? 'dark' : 'light'}
                    onChange={(value) => {
                      if (value === 'dark') setDarkTheme();
                      else setLightTheme();
                    }}
                  >
                    <RadioButton id="settings-theme-light" labelText="Light" value="light" />
                    <RadioButton id="settings-theme-dark" labelText="Dark" value="dark" />
                  </RadioButtonGroup>
                </div>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Tile>
      </Column>
    </Grid>
  );
}
