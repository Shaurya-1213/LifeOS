import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Company, ICompany } from '../models/Company';
import { Project, IProject } from '../models/Project';
import { BusinessIdea, IBusinessIdea } from '../models/BusinessIdea';
import { Client, IClient } from '../models/Client';
import { Meeting, IMeeting } from '../models/Meeting';

export class CompanyRepository extends BaseRepository<ICompany> {
  constructor() {
    super(Company);
  }
}

export class ProjectRepository extends BaseRepository<IProject> {
  constructor() {
    super(Project);
  }
}

export class BusinessIdeaRepository extends BaseRepository<IBusinessIdea> {
  constructor() {
    super(BusinessIdea);
  }
}

export class ClientRepository extends BaseRepository<IClient> {
  constructor() {
    super(Client);
  }
}

export class MeetingRepository extends BaseRepository<IMeeting> {
  constructor() {
    super(Meeting);
  }
}
