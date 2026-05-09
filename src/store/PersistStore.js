import { action, observable } from 'mobx';
import { persist } from 'mobx-persist';
import { SERVER_ADDRESS } from '../../server_config';

class PersistStore {
  @persist @observable token = null;
  @persist @observable role = null;
  @persist @observable name = '';
  @persist @observable family = '';

  @persist('object') @observable versionInfo = '';

  @persist('list') @observable surveys = [];
  @persist('list') @observable surveyComplete = [];
  @persist('list') @observable executionLists = [];
  @persist('list') @observable executions = [];

  @persist('object') @observable incompleteExecution = null;

  @observable serverUrl = SERVER_ADDRESS;

  @action setUserData(data) {
    this.token = data.token;
    this.name = data.name;
    this.family = data.family;
    this.role = data.role;
  }

  @action clearStore() {
    this.token = null;
    this.name = null;
    this.family = null;
    this.role = null;
    this.surveys = [];
    this.surveyComplete = [];
    this.executionLists = [];
    this.incompleteExecution = null;
    this.versionInfo = null;
  }

  @action clearOfflineCache() {
    this.surveys = [];
    this.surveyComplete = [];
    this.executionLists = [];
  }

  @action setSurveyList(surveys) {
    this.surveys = surveys;
  }

  @action setVersionInfo(info) {
    this.versionInfo = info;
  }

  @action getSurveyComplete(id) {
    for (let i = 0; i < this.surveyComplete.length; i++) {
      if (this.surveyComplete[i].id == id) {
        return this.surveyComplete[i];
      }
    }
    return null;
  }

  @action setSurveyComplete(surveyComplete) {
    for (let i = 0; i < this.surveyComplete.length; i++) {
      if (this.surveyComplete[i].id == surveyComplete.id) {
        this.surveyComplete[i] = surveyComplete;
        return;
      }
    }
    this.surveyComplete.push(surveyComplete);
  }

  @action getExecutionList(id) {
    let list = this.getOfflineExecutionList(id);
    for (let i = 0; i < this.executionLists.length; i++) {
      if (this.executionLists[i].id == id) {
        return list.concat(this.executionLists[i].list);
      }
    }
    return list;
  }

  @action getOfflineExecutionList(id) {
    let list = [];
    for (let i = 0; i < this.executions.length; i++) {
      if (this.executions[i].surveyId == id) {
        list.push(this.executions[i]);
      }
    }
    return list;
  }

  @action setExecutionList(id, list) {
    for (let i = 0; i < this.executionLists.length; i++) {
      if (this.executionLists[i].id == id) {
        this.executionLists[i].list = list;
        return;
      }
    }
    this.executionLists.push({ id: id, list: list });
  }

  @action storeOfflineExecution(execution) {
    this.executions.push(execution);
  }
  @action clearOfflineExecution() {
    this.executions = [];
  }

  @action clearIncompleteExecution() {
    this.incompleteExecution = null;
  }

  @action setIncompleteExecution(execution) {
    if (this.incompleteExecution) {
      this.incompleteExecution = { ...this.incompleteExecution, ...execution };
    } else {
      this.incompleteExecution = execution;
    }
  }

  @action getIncompleteExecution() {
    return this.incompleteExecution;
  }

  @action hasIncompleteExecution() {
    if (this.incompleteExecution) return true;
    else return false;
  }
}

const persistStore = new PersistStore();

export default persistStore;
